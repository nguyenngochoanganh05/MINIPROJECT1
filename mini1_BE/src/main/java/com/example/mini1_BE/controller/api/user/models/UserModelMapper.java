package com.example.mini1_BE.controller.api.user.models;
import com.example.mini1_BE.dto.user.ForgotPass;
import com.example.mini1_BE.dto.user.Password;
import com.example.mini1_BE.dto.user.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;


@Mapper(componentModel = "spring")
public interface UserModelMapper {
    //Map Model -> DTO, luồng di chuyển controler -> service
    User toDto (UserRequest userRequest);
    User toDtoUpdate (UserUpdateRequest userUpdateRequest);
    Password toDtoPass(PasswordRequest passwordRequest);
    ForgotPass toDtoForgot (ForgotPassRequest forgotPassRequest);
    //Map DTO -> Model
    UserResponse toModel(User user);
    PasswordResponse toModelPass(Password password);
    List<UserResponse> toModels(List<User> user);

}
