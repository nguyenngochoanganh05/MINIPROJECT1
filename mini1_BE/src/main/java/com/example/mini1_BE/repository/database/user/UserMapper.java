package com.example.mini1_BE.repository.database.user;

import com.example.mini1_BE.dto.user.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;
@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "id", ignore = true)
    UserEntity toEntity(User user);

    @Mapping(target = "password", ignore = true)
    @Mapping(source = "roleName", target = "roleName")
    @Mapping(source = "organizationName", target = "organizationName")
    @Mapping(source = "organizationId", target = "organizationId")
    User toDtoFull(UserEntity entity, String roleName, String organizationName, Long organizationId);

    @Mapping(target = "password", ignore = true)
    @Mapping(source = "roleName", target = "roleName")
    User toDto(UserEntity entity, String roleName);

    @Mapping(target = "password", ignore = true)
    User toDtoPage (UserEntity userEntity);
    @Mapping(target = "password", ignore = true)
    List<User> toDtos(List<UserEntity> list);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "avatar", ignore = true)
    @Mapping(target = "status", ignore = true)
    void updateEntityFromDto(User user, @MappingTarget UserEntity entity);

    @Mapping(target = "password", ignore = true)
    @Mapping(constant = "Bearer", target = "tokenType")
    @Mapping(source = "entity.id", target = "id")
    @Mapping(source = "entity.username", target = "username")
    @Mapping(source = "entity.fullname", target = "fullname")
    @Mapping(source = "entity.phoneNumber", target = "phoneNumber")
    @Mapping(source = "entity.email", target = "email")
    @Mapping(source = "entity.avatar", target = "avatar")
    @Mapping(source = "roleName", target = "roleName") // Map List<String> vào
    @Mapping(source = "accessToken", target = "accessToken")
    @Mapping(source = "refreshToken", target = "refreshToken")
    @Mapping(source = "expiresIn", target = "expiresIn")
    User toDtoWithTokens(UserEntity entity, String accessToken, String refreshToken, Long expiresIn, String roleName);
}