package com.example.mini1_BE.controller.api.user.course.models;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;
@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserCourseRequest {
//    Long id;
    Long userId;
    Long courseId;
}
