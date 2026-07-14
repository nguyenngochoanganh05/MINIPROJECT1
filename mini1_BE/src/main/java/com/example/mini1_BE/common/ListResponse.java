package com.example.mini1_BE.common;

import java.util.List;

public record ListResponse<T> (
    List<T> data,   // Mảng danh sách kết quả (Ví dụ: List<CourseResponse>)
    String message,
    String status
){
}