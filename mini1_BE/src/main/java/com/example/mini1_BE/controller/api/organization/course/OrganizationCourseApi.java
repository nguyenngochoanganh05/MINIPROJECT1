package com.example.mini1_BE.controller.api.organization.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api/org-course")
public interface OrganizationCourseApi {
    @GetMapping("/{id}")
    Paging<CourseResponse> getOrgCourse (
            @PathVariable("id") Long id,
            @RequestParam(name = "search", defaultValue = "") String search,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    @DeleteMapping("/{id}")
    ValueResponse<Void> deleteCourse(@PathVariable("id") Long id);
}
