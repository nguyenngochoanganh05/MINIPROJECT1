package com.example.mini1_BE.controller.api.user.auth.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class RefreshTokenResponse {
    private String username;
    private String accessToken;
    private String refreshToken;
}
