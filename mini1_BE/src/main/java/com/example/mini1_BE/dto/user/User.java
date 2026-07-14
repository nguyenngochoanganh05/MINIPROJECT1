package com.example.mini1_BE.dto.user;

import com.example.mini1_BE.enums.AccountStatus;

import java.util.List;

public record User(
        Long id,
        String username,
        String fullname,
        String phoneNumber,
        String password,
        String email,
        String avatar,
        AccountStatus status,
        String roleName,
        String organizationName,
        Long organizationId,
        String accessToken,
        String refreshToken,
        String tokenType,
        Long expiresIn
) {
}
