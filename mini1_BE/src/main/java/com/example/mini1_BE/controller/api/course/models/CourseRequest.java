package com.example.mini1_BE.controller.api.course.models;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

public record CourseRequest (
    String title,
    Long teacherId,
    String description,
    Long price
//    String thumbnail;
//    String video;
){
}
