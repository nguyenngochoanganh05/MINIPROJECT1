package com.example.mini1_BE.service.user;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.UserCriteria;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.user.UserSpecification;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.mini1_BE.repository.database.user.UserRepository;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserQueryService {
    UserRepository userRepository;
    UserMapper userMapper;
    UserRoleRepository userRoleRepository;
    OrganizationUserRepository organizationUserRepository;
    Page<User> findAll(UserCriteria criteria, Pageable pageable){
        Specification<UserEntity> spec = UserSpecification.withCriteria(criteria);
        Page<UserEntity> page = userRepository.findAll(spec, pageable);
        List<Long> userIds = page.getContent().stream().map(UserEntity::getId).toList();

        // 1. Tối ưu lấy Role Map
        Map<Long, String> roleMap = userRoleRepository.findRoleNamesByUserIds(userIds)
                .stream().collect(Collectors.toMap(r -> (Long) ((Object[]) r)[0], r -> (String) ((Object[]) r)[1]));

        // 2. Lấy danh sách liên kết tổ chức để tránh N+1
        Map<Long, OrganizationUserEntity> orgUserMap = organizationUserRepository.findAllByUserIdIn(userIds)
                .stream().collect(Collectors.toMap(OrganizationUserEntity::getUserId, ou -> ou));

        return page.map(userEntity -> {
            String roleName = roleMap.getOrDefault(userEntity.getId(), "N/A");
            OrganizationUserEntity ou = orgUserMap.get(userEntity.getId());
            // Xử lý an toàn: Nếu không tìm thấy ou, orgName và orgId sẽ là null
            String orgName = (ou != null) ? organizationUserRepository.findOrganizationNameByUserId(userEntity.getId()) : null;
            Long orgId = (ou != null) ? ou.getOrganizationId() : null;

            return userMapper.toDtoFull(userEntity, roleName, orgName, orgId);
        });
    }
    User findById(Long id){
        UserEntity userEntity = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        String role = userRoleRepository.findRoleNameByUserId(id);
        OrganizationUserEntity organizationUserEntity = organizationUserRepository.findByUserId(userEntity.getId());

        String orgName = null;
        Long orgId = null;

        if (organizationUserEntity != null) {
            orgId = organizationUserEntity.getOrganizationId();
            // Chỉ lấy tên nếu entity tồn tại
            orgName = organizationUserRepository.findOrganizationNameByUserId(userEntity.getId());
            return userMapper.toDtoFull(userEntity,role, orgName,orgId);
        }
        return userMapper.toDto(userEntity,role);
    }

    public User getMyProfile() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        UserEntity userEntity = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thông tin người dùng"));

        // 2. Lấy Role (an toàn)
        String role = userRoleRepository.findRoleNameByUserId(userEntity.getId());

        // 3. Xử lý Organization an toàn
        OrganizationUserEntity organizationUserEntity = organizationUserRepository.findByUserId(userEntity.getId());

        String orgName = null;
        Long orgId = null;

        if (organizationUserEntity != null) {
            orgId = organizationUserEntity.getOrganizationId();
            // Chỉ lấy tên nếu entity tồn tại
            orgName = organizationUserRepository.findOrganizationNameByUserId(userEntity.getId());
            return userMapper.toDtoFull(userEntity,role, orgName,orgId);
        }
        return userMapper.toDto(userEntity,role);
    }
}
