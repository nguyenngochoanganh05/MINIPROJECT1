package com.example.mini1_BE.repository.database.user.course;

import com.example.mini1_BE.dto.user.course.UserCourse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserCourseMapper {
    // dto -> entity
    @Mapping(target = "id",ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "status", ignore = true)
    UserCourseEntity toEntity(UserCourse userCourse);
    //entity->dto
    UserCourse toDto (UserCourseEntity courseEntity, String courseName);
    List<UserCourse> toDtos (List<UserCourseEntity> list);
    @Mapping(target = "id",ignore = true)
    void updateDtoToEntity(UserCourse userCourse, @MappingTarget UserCourseEntity userCourseEntity);
}
