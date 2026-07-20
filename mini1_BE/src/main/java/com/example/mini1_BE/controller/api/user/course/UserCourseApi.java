package com.example.mini1_BE.controller.api.user.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.controller.api.user.course.models.ChangeEnrollStatusRequest;
import com.example.mini1_BE.controller.api.user.course.models.UserCourseRequest;
import com.example.mini1_BE.controller.api.user.course.models.UserCourseResponse;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@Tag(name = "User + Course", description = "API quản lý đăng ký khóa học của học viên")
@RequestMapping("/api/user-courses") // Đổi sang gạch ngang theo chuẩn RESTful URL
public interface UserCourseApi {

    @PostMapping
    @PreAuthorize("hasAnyRole('USER')")
    ValueResponse<UserCourseResponse> create(
            @RequestBody @Valid UserCourseRequest userCourseRequest
    ); // Đăng ký khóa học

    @GetMapping
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN')")
    Paging<UserCourseResponse> findAll(
            @RequestParam(name = "search", defaultValue = "") String search,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    // Xem chi tiết một lượt đăng ký cụ thể
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN') or #userId == authentication.principal.id")
    ValueResponse<UserCourseResponse> findById(@PathVariable("id") Long id);

    // Xem danh sách các khóa học mà 1 sinh viên đã đăng ký
    @GetMapping("/users/{userId}")
    //PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN') or #userId == authentication.principal.id")
    Paging<CourseResponse> findByIdUserId(
            @PathVariable("userId") Long userId,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    // Xem danh sách các sinh viên đã đăng ký 1 khóa học cụ thể
    @GetMapping("/courses/{courseId}")
//    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN','SUPER_ADMIN'") //chỉnh sau
    Paging<UserResponse> findByIdCourseId(
            @PathVariable("courseId") Long courseId,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    @PutMapping("/users/{userId}/courses/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN') or #userId == authentication.principal.id")
    ValueResponse<Void> update(
            @PathVariable("userId") Long userId,
            @PathVariable("courseId") Long courseId,
            @RequestBody @Valid UserCourseRequest userRequest
    ); //ko xài ??

    @PatchMapping("/courses/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    ValueResponse<Void> changeEnrollStatus (
            @PathVariable("courseId") Long courseId,
            @RequestBody ChangeEnrollStatusRequest request
            );
    @DeleteMapping("/users/{userId}/courses/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN') or #userId == authentication.principal.id")
    ValueResponse<Void> delete(
            @PathVariable("userId") Long userId,
            @PathVariable("courseId") Long courseId
    );// phát triển theo hướng hủy khóa học -> cart
}