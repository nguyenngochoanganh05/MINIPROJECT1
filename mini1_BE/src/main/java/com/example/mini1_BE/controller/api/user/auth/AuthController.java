package com.example.mini1_BE.controller.api.user.auth;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.auth.models.*;
import com.example.mini1_BE.dto.user.RefreshToken;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.service.user.auth.AuthUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class AuthController implements AuthApi{
    AuthModelMapper authModelMapper;
    AuthUseCaseService authUseCaseService;
    @Override
    public ValueResponse<AuthResponse> login (AuthRequest authRequest){
        User user = authModelMapper.toDto(authRequest);
        AuthResponse authResponse = authModelMapper.toModel(authUseCaseService.login(user));
        return ValueResponse.of(authResponse);
    }
    @Override
    public ValueResponse<Void> logout(String header){
        authUseCaseService.logout(header);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<?> refreshToken(RefreshTokenRequest request) {
        RefreshToken token =authModelMapper.toDtoToken(request);
        try {
            RefreshTokenResponse response = authModelMapper.toModelToken(authUseCaseService.refreshToken(token));
            return ValueResponse.of(response);
        } catch (RuntimeException e) {
            // Trả về HTTP Status 403 Forbidden hoặc 401 Unauthorized khi token không hợp lệ
            return ValueResponse.ofFail(e.getMessage(),"403");
        }
    }
}
