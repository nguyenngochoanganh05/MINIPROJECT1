package com.example.mini1_BE.repository.database.user;

import com.example.mini1_BE.common.audit.BaseEntity;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.enums.AuthProvider;

import com.example.mini1_BE.repository.database.roles.RoleEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "users") // Tên bảng sẽ được tạo trong Postgres
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "username", unique = true, nullable = false, length = 100)
    private String username;

    @Column(name = "fullname", length = 150)
    private String fullname;

    @Column(name = "phone_number", length = 20)
    private String phoneNumber;

    @Column(name = "email", unique = true, nullable = false, length = 150)
    private String email;

    @Column(name = "password", nullable = false, length = 225)
    private String password;

    @Column(name = "avatar", length = 225)
    private String avatar;

    //Nâng cấp provider thành entity
    @Enumerated(EnumType.STRING)
    @Column(name = "provider", nullable = false, length = 50)
    private AuthProvider provider;

    @Column(name = "provider_id", nullable = true)
    private String providerId;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private AccountStatus status;

    @Column(name = "is_deleted")
    private boolean isDeleted = false;

}