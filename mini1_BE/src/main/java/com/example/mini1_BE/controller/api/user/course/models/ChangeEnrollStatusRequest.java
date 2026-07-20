package com.example.mini1_BE.controller.api.user.course.models;

import com.example.mini1_BE.enums.CourseRegisterStatus;
import jakarta.validation.constraints.NotNull;

public record ChangeEnrollStatusRequest(
        Long userId,
        @NotNull Long senderId,
        @NotNull CourseRegisterStatus status, // Ví dụ: "APPROVED" hoặc "REJECTED"
        String reason
) {
}
