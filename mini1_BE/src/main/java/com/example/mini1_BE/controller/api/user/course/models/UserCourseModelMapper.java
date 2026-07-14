package com.example.mini1_BE.controller.api.user.course.models;

import com.example.mini1_BE.dto.user.course.UserCourse;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserCourseModelMapper {
    // ->dto
    UserCourse toDto(UserCourseRequest userCourseRequest);
    UserCourseResponse toModel (UserCourse userCourse);
    List<UserCourseResponse> toModels (List<UserCourse> list);
}
