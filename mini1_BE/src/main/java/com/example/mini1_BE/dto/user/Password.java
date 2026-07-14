package com.example.mini1_BE.dto.user;

import java.time.LocalDateTime;

public record Password(
        String oldPassword,
        String newPassword,
        LocalDateTime updatedAt
) {
}
