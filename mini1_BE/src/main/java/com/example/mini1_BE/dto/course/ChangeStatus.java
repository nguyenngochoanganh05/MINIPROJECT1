package com.example.mini1_BE.dto.course;

import com.example.mini1_BE.enums.CourseStatus;

public record ChangeStatus(
        Long senderId,
        CourseStatus status, // Ví dụ: "PUBLISHED" hoặc "REJECTED"
        String reason
) {
}
