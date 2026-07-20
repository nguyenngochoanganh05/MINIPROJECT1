package com.example.mini1_BE.dto.user;

import com.example.mini1_BE.enums.AccountStatus;

public record UserCriteria(
        String username,
        String email,
        String fullname,
        AccountStatus status,
        Long roleId
) {
}
