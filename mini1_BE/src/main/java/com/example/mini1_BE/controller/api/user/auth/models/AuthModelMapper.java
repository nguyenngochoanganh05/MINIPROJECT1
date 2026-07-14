package com.example.mini1_BE.controller.api.user.auth.models;

import com.example.mini1_BE.controller.api.user.models.UserRequest;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.user.RefreshToken;
import com.example.mini1_BE.dto.user.User;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AuthModelMapper {
    User toDto (AuthRequest authRequest);

    //Map DTO -> Model
    AuthResponse toModel(User user);
    List<AuthResponse> toModels(List<User> user);

    RefreshToken toDtoToken(RefreshTokenRequest request);
    RefreshTokenResponse toModelToken (RefreshToken token);
}
