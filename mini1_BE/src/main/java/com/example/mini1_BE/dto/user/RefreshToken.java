package com.example.mini1_BE.dto.user;

public record RefreshToken(
        String username,
        String accessToken,
        String refreshToken

) {
}
