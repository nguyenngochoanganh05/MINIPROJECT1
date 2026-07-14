package com.example.landing_service.controller.home.models;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class CourseCardResponse {
    Long id;
    String title;
    String thumbnailUrl;
    String teacherName;
    Double price;
    Double rating;
    Integer totalStudents;
}
