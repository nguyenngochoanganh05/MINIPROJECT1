package com.example.mini1_BE.dto.user.course;

import com.example.mini1_BE.enums.CourseRegisterStatus;

public record ChangeEnrollStatus(
        Long userId,
        Long senderId,
        CourseRegisterStatus status, // Ví dụ: "APPROVED" hoặc "REJECTED"
        String reason
) {
}
