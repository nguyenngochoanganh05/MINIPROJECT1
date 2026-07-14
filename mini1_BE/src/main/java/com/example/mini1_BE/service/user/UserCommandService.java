package com.example.mini1_BE.service.user;


import com.example.mini1_BE.dto.user.ForgotPass;
import com.example.mini1_BE.dto.user.Password;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.enums.AuthProvider;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.roles.RoleEntity;
import com.example.mini1_BE.repository.database.roles.RoleRepository;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import com.example.mini1_BE.service.minio.FileMetadataUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // Import thư viện này
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserCommandService {
    UserRepository userRepository;
    UserMapper userMapper;
    PasswordEncoder passwordEncoder;
    RoleRepository roleRepository;
    UserRoleRepository userRoleRepository;
    OrganizationRepository organizationRepository;
    OrganizationUserRepository organizationUserRepository;
    FileMetadataUseCaseService fileMetadataUseCaseService;
    @Transactional
    public User create(User userDto) {
        UserEntity user = userMapper.toEntity(userDto);
        user.setProvider(AuthProvider.LOCAL);
        user.setProviderId(null);
        user.setStatus(AccountStatus.ACTIVE);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        UserEntity savedUser = userRepository.save(user);

        RoleEntity defaultRole = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() -> new RuntimeException("Không tìm thấy ROLE_USER trong hệ thống!"));
        UserRoleEntity userRole = UserRoleEntity.builder()
                .userId(savedUser.getId())
                .roleId(defaultRole.getId())
                .build();
        userRoleRepository.save(userRole);
        String orgName = null;
        Long orgId = null;
        if (userDto.organizationId()!= null && organizationRepository.existsById(userDto.organizationId())){
            OrganizationEntity organization = organizationRepository.findById(userDto.organizationId())
                    .orElseThrow(()-> new RuntimeException("Không tìm thấy tổ chức"));
            OrganizationUserEntity organizationUser = OrganizationUserEntity.builder()
                    .organizationId(userDto.organizationId())
                    .userId(savedUser.getId())
                    .build();
            orgName = organization.getName();
            orgId = organization.getId();
            organizationUserRepository.save(organizationUser);
        }
        // SỬA Ở ĐÂY: Truyền vào một List chứa 1 phần tử là defaultRole.getName()
        return userMapper.toDtoFull(savedUser, defaultRole.getName(), orgName, orgId);
    }

    @Transactional
    public void update(Long id, User userDto) {
        UserEntity existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + id));

        userMapper.updateEntityFromDto(userDto, existingUser);
        userRepository.save(existingUser);
    }

    @Transactional
    public void delete(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy User với ID: " + id);
        }
        // Xóa role trước để tránh lỗi khóa ngoại (Foreign Key Constraint)
        UserRoleEntity roles = userRoleRepository.findByUserId(id);
        if (roles.getRoleId() == 1) {
            throw new RuntimeException("Không thể xóa");
        }
        userRoleRepository.delete(roles);

        userRepository.deleteById(id);
    }
    @Transactional
    public void changePassword(Long id, Password pass) {
        UserEntity existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + id));

        // 2. So sánh mật khẩu (Lấy từ DTO truyền vào so với Entity lấy lên)
        if (!passwordEncoder.matches(pass.oldPassword(), existingUser.getPassword())) {
            throw new RuntimeException("Mật khẩu cũ không chính xác!");
        }
        existingUser.setPassword(passwordEncoder.encode(pass.newPassword()));
        userRepository.save(existingUser);
    }
    @Transactional
    public void changeAvatar(Long id, MultipartFile avatar) {
        if (avatar.isEmpty()) throw new RuntimeException("Không ghi đè ảnh");
        UserEntity existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + id));
        String avatarPath = fileMetadataUseCaseService.uploadMultipartAvatar(avatar.getOriginalFilename(),avatar);
        existingUser.setAvatar(avatarPath);
        userRepository.save(existingUser);
    }

    @Transactional
    public void forgotPassword(ForgotPass forgotPass) {
        UserEntity actor = userRepository.findById(forgotPass.actorId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + forgotPass.actorId()));
        UserEntity target = userRepository.findById(forgotPass.targetId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + forgotPass.targetId()));
        this.validateAccess(actor,target);
        target.setPassword(passwordEncoder.encode(forgotPass.newPassword()));
        userRepository.save(target);
    }

    @Transactional
    public User changeUserStatus(Long id, AccountStatus status) {
        UserEntity existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy User với ID: " + id));
        UserRoleEntity userRoleEntity = userRoleRepository.findByUserId(existingUser.getId());
        if (userRoleEntity.getRoleId() == 1){
            throw new RuntimeException( "Không thể dổi trạng thái tài khoản này!");
        }
        existingUser.setStatus(status);
        RoleEntity role = roleRepository.findById(userRoleEntity.getRoleId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy tên role"));
        OrganizationUserEntity organizationUser = organizationUserRepository.findByUserId(id);
        UserEntity saved = userRepository.save(existingUser);
        OrganizationEntity organizationEntity = organizationRepository.findById(organizationUser.getUserId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy tổ chức"));
        return userMapper.toDtoFull(saved, role.getName(), organizationEntity.getName(), organizationEntity.getId() );
    }
    private void validateAccess(UserEntity actor, UserEntity target) {
        Long actorId = userRoleRepository.findByUserId(actor.getId()).getRoleId();
        Long targetID = userRoleRepository.findByUserId(target.getId()).getRoleId();
        // 1. Super Admin có toàn quyền - bypass mọi kiểm tra
        if (actorId == 1) return;

        // 2. Admin chỉ được làm việc với người có quyền thấp hơn
        // Nếu actor (Admin) không có quyền cao hơn target, chặn lại
        if (actorId >= targetID) {
            throw new AccessDeniedException("Bạn không có quyền thực hiện thao tác trên tài khoản này.");
        }
    }
}
