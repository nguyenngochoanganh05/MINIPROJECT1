package com.example.mini1_BE.service.user.roles;

import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.roles.UserRole;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserRoleUseCaseService {
    UserRoleCommandService userRoleCommandService;
    UserRoleQueryService userRoleQueryService;

    @Transactional
    public UserRole findByUserId(Long userId) {
        return userRoleQueryService.findByUserId(userId);
    }

    @Transactional
    public Page<User> findByRoleName(String role, Pageable pageable) {

        return userRoleQueryService.findByRoleName(role, pageable);
    }

    @Transactional
    public void updateRole(Long userId, UserRole request) {
       userRoleCommandService.updateRole(userId,request);
    }

    @Transactional
    public void deleteRole(Long userId) {
        userRoleCommandService.deleteRole(userId);
    }
}
