package com.example.mini1_BE.controller.api.course.models;

import com.example.mini1_BE.enums.CourseStatus;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;


public record CourseResponse (
    Long id,
    String title,
    Long teacherId,
    String teacherName,
    String description,
    Long price,
    String thumbnail,
    String video,
    String organizationName,
    Long organizationId,
    CourseStatus courseStatus
){
}
