package com.example.landing_service.dto;

import com.example.landing_service.controller.home.models.CourseCardResponse;
import lombok.Builder;

import java.util.List;

@Builder
public record Home(
        List<CourseCardResponse> featuredCourses
//        List<CourseCardResponse> newestCourses,
//        List<CourseCardResponse> bestSellerCourses
) {}
