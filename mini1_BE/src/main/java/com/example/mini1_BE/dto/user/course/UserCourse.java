package com.example.mini1_BE.dto.user.course;

import java.time.LocalDateTime;

public record UserCourse(
        Long id,
        Long userId,
        Long courseId,
        String courseName,
        LocalDateTime createdAt,
        String status
) {
}
