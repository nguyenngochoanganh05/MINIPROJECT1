package com.example.mini1_BE.configuration;

import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.enums.AuthProvider;
import com.example.mini1_BE.repository.database.roles.RoleEntity;
import com.example.mini1_BE.repository.database.roles.RoleRepository;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class DataSeeder implements CommandLineRunner {

    RoleRepository roleRepository;
    UserRepository userRepository;
    UserRoleRepository userRoleRepository;
    PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // 1. KHỞI TẠO CÁC ROLE HỆ THỐNG
        if (roleRepository.count() == 0) {
            RoleEntity superAdminRole = RoleEntity.builder().name("ROLE_SUPER_ADMIN").build();
            RoleEntity adminRole = RoleEntity.builder().name("ROLE_ADMIN").build();
            RoleEntity instructorRole = RoleEntity.builder().name("ROLE_INSTRUCTOR").build();
            RoleEntity userRole = RoleEntity.builder().name("ROLE_USER").build();

            roleRepository.saveAll(List.of(superAdminRole, adminRole, instructorRole, userRole));
            System.out.println("====== ĐÃ KHỞI TẠO CÁC ROLE MẶC ĐỊNH THÀNH CÔNG ======");
        }

        // 2. KHỞI TẠO TÀI KHOẢN SUPER ADMIN ĐẦU TIÊN
        if (userRepository.findByUsername("superadmin").isEmpty()) {
            RoleEntity superAdminRole = roleRepository.findByName("ROLE_SUPER_ADMIN")
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy ROLE_SUPER_ADMIN"));

            UserEntity superAdmin = UserEntity.builder()
                    .username("superadmin")
                    .email("anh.nguyen1812@hcmut.edu.vn")
                    .password(passwordEncoder.encode("14421695"))
                    .fullname("Super Admin Hệ Thống")
                    .provider(AuthProvider.LOCAL)
                    .status(AccountStatus.ACTIVE)
                    .build();

            // Lưu User trước để có ID
            UserEntity savedSuperAdmin = userRepository.save(superAdmin);

            // Tạo bản ghi trung gian UserRoleEntity
            UserRoleEntity userRole = UserRoleEntity.builder()
                    .userId(savedSuperAdmin.getId())
                    .roleId(savedSuperAdmin.getId())
                    .build();

            userRoleRepository.save(userRole);
            System.out.println("====== ĐÃ TẠO TÀI KHOẢN SUPER ADMIN THÀNH CÔNG ======");
        }
    }
}