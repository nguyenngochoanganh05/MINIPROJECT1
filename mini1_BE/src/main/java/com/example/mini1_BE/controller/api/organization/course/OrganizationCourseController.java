package com.example.mini1_BE.controller.api.organization.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseModelMapper;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.organization.course.OrganizationCourse;
import com.example.mini1_BE.service.organization.course.OrganizationCourseUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PACKAGE, makeFinal = true)
public class OrganizationCourseController implements OrganizationCourseApi{
    CourseModelMapper courseModelMapper;
    OrganizationCourseUseCaseService organizationCourseUseCaseService;
    @Override
    public Paging<CourseResponse> getOrgCourse(Long id, String search, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Course> coursePage = organizationCourseUseCaseService.getOrgCourse(id,search,pageable);
        List<CourseResponse> list = courseModelMapper.toModels(coursePage.getContent());
        return Paging.fromSpringPage(coursePage.map(courseModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<Void> deleteCourse(Long id) {
        organizationCourseUseCaseService.deleteCourse(id);
        return ValueResponse.of(null);
    }
}
