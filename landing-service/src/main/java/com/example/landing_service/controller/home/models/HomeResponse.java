package com.example.landing_service.controller.home.models;

import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.List;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class HomeResponse {
    List<CourseCardResponse> featuredCourses;
//
//    List<CourseCardResponse> newestCourses;
//
//    List<CourseCardResponse> bestSellerCourses;
}
