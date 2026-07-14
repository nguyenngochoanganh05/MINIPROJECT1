package com.example.mini1_BE.dto.user.roles;

import com.example.mini1_BE.dto.user.User;

import java.util.List;

public record UserRole(
        Long userId,
        Long roleId,
        String roleName,
        List<User> users
) {
}
