package com.example.mini1_BE.repository.database.user.roles;

import com.example.mini1_BE.dto.user.course.UserCourse;
import com.example.mini1_BE.dto.user.roles.UserRole;
import com.example.mini1_BE.repository.database.user.course.UserCourseEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserRoleMapper {
    @Mapping(target = "id",ignore = true)
    UserRoleEntity toEntity(UserRole userRole);
    //entity->dto
    UserRole toDto (UserRoleEntity roleEntity);
    List<UserRole> toDtos (List<UserRoleEntity> list);
    @Mapping(target = "id",ignore = true)
    void updateDtoToEntity(UserRole userRole, @MappingTarget UserRoleEntity userRoleEntity);
}
