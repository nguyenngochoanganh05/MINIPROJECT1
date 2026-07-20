package com.example.mini1_BE.controller.api.organization.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.enums.CourseStatus;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RequestMapping("/api/org-course")
public interface OrganizationCourseApi {
    @GetMapping("/{id}")
    Paging<CourseResponse> getOrgCourse (
            @PathVariable("id") Long organizationId,
            @RequestParam(required = false) Long teacherId,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) CourseStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdTo,
            @RequestParam(name = "sort", required = false) String sort,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    @DeleteMapping("/{id}")
    ValueResponse<Void> deleteCourse(@PathVariable("id") Long id);
}
