package com.example.mini1_BE.controller.grpc.course.mapper;

import com.hoanganh.protobuf.eduplatform.domain.course.Course;
import org.mapstruct.Mapper;


@Mapper(componentModel = "spring")
public interface CourseGrpcMapper {
    Course toProto(com.example.mini1_BE.dto.course.Course entity);
}
