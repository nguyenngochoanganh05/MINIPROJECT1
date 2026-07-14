package com.example.mini1_BE.dto.user;

public record ForgotPass(
        Long actorId,
        Long targetId,
        String newPassword
) {
}
