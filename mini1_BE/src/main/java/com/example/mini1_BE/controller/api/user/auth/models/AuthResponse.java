package com.example.mini1_BE.controller.api.user.auth.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


public record AuthResponse (
        Long id,
        String username,
        String roleName,
        String organizationName,
        String accessToken,
        String refreshToken,
        String tokenType,
        Long expiresIn
){
}
