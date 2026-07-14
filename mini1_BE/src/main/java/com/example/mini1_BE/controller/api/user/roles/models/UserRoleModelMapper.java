package com.example.mini1_BE.controller.api.user.roles.models;

import com.example.mini1_BE.controller.api.user.models.UserRequest;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.roles.UserRole;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserRoleModelMapper {
    UserRole toDto (UserRoleRequest userRoleRequest);

    //Map DTO -> Model
    UserRoleResponse toModel(UserRole user);
    List<UserRoleResponse> toModels(List<UserRole> user);
}
