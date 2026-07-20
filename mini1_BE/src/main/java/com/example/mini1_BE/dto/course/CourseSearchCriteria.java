package com.example.mini1_BE.dto.course;

import com.example.mini1_BE.enums.CourseStatus;

import java.time.LocalDateTime;

public record CourseSearchCriteria(
        String title,
        CourseStatus status,
        Long teacherId,
        Boolean isPublic,
        Long priceFrom,
        Long priceTo,
        LocalDateTime createdFrom,
        LocalDateTime createdTo
) {
}
