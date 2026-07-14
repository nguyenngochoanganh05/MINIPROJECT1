package com.example.mini1_BE.dto.organization;

import java.time.LocalDateTime;

public record Organization(
        Long id,
        String name,
        String address,
        String phoneNumber,
        String email,
        String logo,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
