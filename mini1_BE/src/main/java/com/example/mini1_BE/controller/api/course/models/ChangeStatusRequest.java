package com.example.mini1_BE.controller.api.course.models;

import com.example.mini1_BE.enums.CourseStatus;
import jakarta.validation.constraints.NotNull;

public record ChangeStatusRequest(
        Long senderId,
        @NotNull CourseStatus status, // Ví dụ: "PUBLISHED" hoặc "REJECTED"
        String reason
) {
}
