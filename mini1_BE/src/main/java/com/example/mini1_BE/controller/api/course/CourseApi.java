package com.example.mini1_BE.controller.api.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.ChangeStatusRequest;
import com.example.mini1_BE.controller.api.course.models.CourseRequest;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "Courses", description = "the course api")
@RequestMapping("/api/courses")
public interface CourseApi {
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN')")
    ValueResponse<CourseResponse> create (
            @ModelAttribute CourseRequest courseRequest,
            @RequestPart("thumbnail") MultipartFile thumbnai,
            @RequestPart(value = "video", required = false) MultipartFile video);

    @GetMapping ("/all")
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN')")
    Paging<CourseResponse> findAll(
            @RequestParam(name = "search", defaultValue = "") String search,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );
    @GetMapping
    Paging<CourseResponse> findPublish(
            @RequestParam(name = "search", defaultValue = "") String search,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    @GetMapping("/teacher/{id}")
    Paging<CourseResponse> findByTeacherId(
            @PathVariable("id") Long teacherId,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size);

    @GetMapping("/{id}")
    ValueResponse<CourseResponse> findById(
            @PathVariable("id") Long id
    );

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN')")
    ValueResponse<Void> update (
            @PathVariable("id") Long id, @RequestBody @Valid CourseRequest courseRequest
    );
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN')")
    @DeleteMapping("/{id}")
    ValueResponse<Void> delete(
            @PathVariable("id") Long id
    ); //xóa cứng của superadmin

    @PatchMapping("/{id}")
    ValueResponse<Void> changeCourseStatus(@PathVariable("id") Long id, @RequestBody @Valid ChangeStatusRequest changeStatusRequest);
}
