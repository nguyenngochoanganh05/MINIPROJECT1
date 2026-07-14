package com.example.mini1_BE.service.user.auth;

import com.example.mini1_BE.dto.user.RefreshToken;
import com.example.mini1_BE.dto.user.User;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class AuthUseCaseService {
    AuthCommandService authCommandService;
    @Transactional
    public User login (User request){
        return authCommandService.login(request);
    }

    @Transactional
    public void logout(String header){
        authCommandService.logout(header);
    }

    public RefreshToken refreshToken(RefreshToken request){
        return authCommandService.refreshAccessToken(request);
    }
}
