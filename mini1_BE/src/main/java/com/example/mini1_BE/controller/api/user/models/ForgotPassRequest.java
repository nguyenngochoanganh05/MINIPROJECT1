package com.example.mini1_BE.controller.api.user.models;

public record ForgotPassRequest(
        Long actorId,
        Long targetId,
        String newPassword
) {
}
