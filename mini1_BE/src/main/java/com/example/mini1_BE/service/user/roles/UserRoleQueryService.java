package com.example.mini1_BE.service.user.roles;

import com.example.mini1_BE.common.ListResponse;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.roles.UserRole;
import com.example.mini1_BE.repository.database.roles.RoleEntity;
import com.example.mini1_BE.repository.database.roles.RoleRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleMapper;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserRoleQueryService {
    UserRoleRepository userRoleRepository;
    UserRoleMapper userRoleMapper;
    RoleRepository roleRepository;
    UserMapper userMapper;

    public UserRole findByUserId(Long userId) {
        UserRoleEntity list = userRoleRepository.findByUserId(userId);
        return userRoleMapper.toDto(list);
    }

    public Page<User> findByRoleName(String roles, Pageable pageable) {
        RoleEntity roleEntity = roleRepository.findByName(roles)
                .orElseThrow(()->new RuntimeException("Không tìm thấy Role Name"));
        Page<UserEntity> list = userRoleRepository.findByRoleId(roleEntity.getId(), pageable);
        return list.map(userMapper::toDtoPage);
    }
}
