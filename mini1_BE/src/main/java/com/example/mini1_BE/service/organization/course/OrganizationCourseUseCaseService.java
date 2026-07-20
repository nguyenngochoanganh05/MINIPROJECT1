package com.example.mini1_BE.service.organization.course;

import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import com.example.mini1_BE.dto.organization.course.OrganizationCourse;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationCourseUseCaseService {
    OrganizationCourseCommandService organizationCourseCommandService;
    OrganizationCourseQueryService organizationCourseQueryService;
    @Transactional
    public Page<Course> getOrgCourse(Long id, CourseSearchCriteria criteria, Pageable pageable) {
        return organizationCourseQueryService.getOrgCourse(id,criteria,pageable);
    }

    @Transactional
    public void deleteCourse(Long id) {
        organizationCourseCommandService.deleteCourse(id);
    }
}
