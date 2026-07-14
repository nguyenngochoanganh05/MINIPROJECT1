package com.example.mini1_BE.service.organization.course;

import com.example.mini1_BE.dto.organization.course.OrganizationCourse;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class OrganizationCourseCommandService {
    OrganizationCourseRepository organizationCourseRepository;
    CourseRepository courseRepository;
    @Transactional
    public void deleteCourse(Long id) {
        CourseEntity courseEntity = courseRepository.findById(id)
                .orElseThrow(()->new RuntimeException("Không tìm thấy khóa học có ID:" +id));
        courseEntity.setDeleted(true);
        courseRepository.save(courseEntity);
    }
}
