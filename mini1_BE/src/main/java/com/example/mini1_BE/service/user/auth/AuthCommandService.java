package com.example.mini1_BE.service.user.auth;

import com.example.mini1_BE.dto.user.RefreshToken;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.enums.AuthProvider;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.redis.BlacklistedTokenRedis;
import com.example.mini1_BE.repository.database.redis.BlacklistedTokenRedisRepository;
import com.example.mini1_BE.repository.database.redis.RefreshTokenRedis;
import com.example.mini1_BE.repository.database.redis.RefreshTokenRedisRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.repository.database.roles.RoleEntity;
import com.example.mini1_BE.repository.database.roles.RoleRepository;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import com.example.mini1_BE.utils.JwtUtils;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.experimental.NonFinal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class AuthCommandService {
    UserRepository userRepository;
    UserMapper userMapper;
    JwtUtils jwtUtils;
    PasswordEncoder passwordEncoder;
    RefreshTokenRedisRepository refreshTokenRedisRepo;
    BlacklistedTokenRedisRepository blacklistedTokenRedisRepo;
    RoleRepository roleRepository;
    OrganizationUserRepository organizationUserRepository;
    @NonFinal
    @Value("${jwt.expiration}")
    Long jwtExpirationMs;
    public User login(User dtoRequest) {
        UserEntity entity = userMapper.toEntity(dtoRequest);
        //entity.setPassword(passwordEncoder.encode(entity.getPassword()));
        // 1. Dùng thông tin từ DTO để gọi Repository (Lấy lên Entity)
        UserEntity existingUser = userRepository.findByUsername(entity.getUsername())
                .orElseThrow(() -> new RuntimeException("Không có tài khoản!"));

        // 2. So sánh mật khẩu (Lấy từ DTO truyền vào so với Entity lấy lên)
        if (!passwordEncoder.matches(entity.getPassword(), existingUser.getPassword())) {
            throw new RuntimeException("Tài khoản hoặc mật khẩu không chính xác!");
        }

        // 3. Xử lý nghiệp vụ: Sinh Token
        String token = jwtUtils.generateToken(existingUser);
        String refreshToken = jwtUtils.generateRefreshToken(existingUser);

        // 5. Lưu Refresh Token vào Redis
        saveRefreshTokenToRedis(existingUser.getUsername(), refreshToken);
        long expired = jwtExpirationMs / 1000L;
        String role = userRoleRepository.findRoleNameByUserId(existingUser.getId());
               // 4. Map Entity ngược lại thành DTO để trả về
        // Gắn thêm token vào DTO (Giả định DTO User của bạn có thuộc tính để chứa token)
        return userMapper.toDtoWithTokens(existingUser, token,refreshToken,expired,role);
    }

    public void logout(String header) {
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);

            // 1. Giải mã token để lấy username và xóa Refresh Token
            try {
                // (Giả định hàm lấy username trong JwtUtils của bạn tên là getUserIdentifierFromJwtToken)
                String username = jwtUtils.getUsernameFromToken(token);
                if (username != null) {
                    refreshTokenRedisRepo.deleteById(username); // Xóa Refresh Token
                }
            } catch (Exception e) {
                // Bỏ qua lỗi nếu Access Token gửi lên đã hết hạn từ trước
                // log.warn("Token gửi lên logout đã hết hạn hoặc không hợp lệ");
            }

            // 2. Đưa Access Token hiện tại vào Blacklist
            BlacklistedTokenRedis blacklistedToken = BlacklistedTokenRedis.builder()
                    .token(token)
                    .expiration(1L) // Lưu vào Redis đúng 1 tiếng
                    .build();

            blacklistedTokenRedisRepo.save(blacklistedToken);
        }
    }

    @Autowired // Nhớ inject UserRoleRepository vào đây
    UserRoleRepository userRoleRepository;

    public User processOAuth2PostLogin(String email, String providerId, AuthProvider provider) {
        UserEntity user = userRepository.findByUsername(email).orElseGet(() -> {
            // 1. Tạo mới nếu chưa có
            UserEntity newUser = UserEntity.builder()
                    .username(email)
                    .password(passwordEncoder.encode(UUID.randomUUID().toString()))
                    .provider(provider)
                    .providerId(providerId)
                    .status(AccountStatus.ACTIVE)
                    .build();
            UserEntity savedUser = userRepository.save(newUser);

            RoleEntity defaultRole = roleRepository.findByName("ROLE_USER")
                    .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy ROLE_USER"));

            userRoleRepository.save(UserRoleEntity.builder()
                    .userId(savedUser.getId())
                    .roleId(defaultRole.getId())
                    .build());

            return savedUser;
        });

        // 2. Lấy role và trả về DTO
        String roles = userRoleRepository.findRoleNameByUserId(user.getId());
        String organizationName = organizationUserRepository.findOrganizationNameByUserId(user.getId());
        OrganizationUserEntity organizationUserEntity = organizationUserRepository.findByUserId(user.getId());
        return userMapper.toDtoFull(user, roles,organizationName, organizationUserEntity.getOrganizationId());
    }

    public void saveRefreshTokenToRedis(String username, String refreshToken) {
        RefreshTokenRedis entity = RefreshTokenRedis.builder()
                .username(username)
                .token(refreshToken)
                .build();
        refreshTokenRedisRepo.save(entity);
    }
    public RefreshToken refreshAccessToken(RefreshToken request) {
        String username = request.username();
        String requestRefreshToken = request.refreshToken();

        UserEntity userEntity = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Không có người dùng này"));
        // Tìm Entity trong Redis bằng ID (username)
        RefreshTokenRedis entityInRedis = refreshTokenRedisRepo.findById(username)
                .orElseThrow(() -> new RuntimeException("Refresh Token đã hết hạn hoặc không tồn tại!"));

        // Kiểm tra xem token gửi lên có khớp với token trong Redis không
        if (!entityInRedis.token().equals(requestRefreshToken)) {
            // Xóa luôn token cũ nếu phát hiện dấu hiệu giả mạo
            refreshTokenRedisRepo.deleteById(username);
            throw new RuntimeException("Refresh Token không hợp lệ. Đã buộc đăng xuất!");
        }

        // Sinh token mới
        String newAccessToken = jwtUtils.generateToken(userEntity);
        String newRefreshToken = jwtUtils.generateRefreshToken(userEntity);//thêm thời hạn

        // Cập nhật lại vào Redis (hàm save sẽ ghi đè record cũ nếu trùng ID)
        saveRefreshTokenToRedis(username, newRefreshToken);

        return new RefreshToken(username, newAccessToken, newRefreshToken);
    }
}
