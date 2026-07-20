package com.example.mini1_BE.enums;

public enum CourseRegisterStatus {
        PENDING,      // Đang chờ Admin duyệt
        APPROVED,     // Đã được duyệt
        REJECTED,     // Bị Admin từ chối
        IN_PROGRESS,  // Đang học
        COMPLETED,    // Đã hoàn thành
        CANCELED      // Học viên tự hủy đơn (trước khi duyệt)
}
