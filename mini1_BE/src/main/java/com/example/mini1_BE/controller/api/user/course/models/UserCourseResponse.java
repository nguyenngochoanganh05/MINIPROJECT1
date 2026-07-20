package com.example.mini1_BE.controller.api.user.course.models;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserCourseResponse {
    Long id;
    Long userId;
    Long courseId;
    String courseName;
    LocalDateTime createdAt;
    String status;
}
