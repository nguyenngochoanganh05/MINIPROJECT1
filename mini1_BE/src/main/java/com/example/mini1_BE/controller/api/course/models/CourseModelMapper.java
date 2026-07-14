package com.example.mini1_BE.controller.api.course.models;

import com.example.mini1_BE.dto.course.ChangeStatus;
import com.example.mini1_BE.dto.course.Course;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CourseModelMapper {
    // map request -> dto
    Course toDto (CourseRequest courseRequest);
    ChangeStatus toDtoStatus (ChangeStatusRequest changeStatusRequest);
    //map dto -> response
    CourseResponse toModel (Course course);
    List<CourseResponse> toModels (List<Course> list);
}
