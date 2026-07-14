package com.example.mini1_BE.dto.course;

import com.example.mini1_BE.enums.CourseStatus;

public record Course(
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
) {
}
