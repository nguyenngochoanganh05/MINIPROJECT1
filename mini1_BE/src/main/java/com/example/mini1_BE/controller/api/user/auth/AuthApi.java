package com.example.mini1_BE.controller.api.user.auth;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.auth.models.AuthRequest;
import com.example.mini1_BE.controller.api.user.auth.models.AuthResponse;
import com.example.mini1_BE.controller.api.user.auth.models.RefreshTokenRequest;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;

@Tag(name = "AuthApi")
@RequestMapping("/api/auth")
public interface AuthApi {

    @PostMapping("/login")
    ValueResponse<AuthResponse> login(@Valid @RequestBody AuthRequest authRequest);

    @PostMapping("/logout")
    ValueResponse<Void> logout (@RequestHeader("Authorization") String header);

    @PostMapping("/refresh-token")
    ValueResponse<?> refreshToken(@RequestBody RefreshTokenRequest request);
}
