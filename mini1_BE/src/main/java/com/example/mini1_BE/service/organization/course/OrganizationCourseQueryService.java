package com.example.mini1_BE.service.organization.course;

import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import com.example.mini1_BE.dto.organization.course.OrganizationCourse;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseMapper;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.course.CourseSpecification;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class OrganizationCourseQueryService {
    OrganizationCourseRepository organizationCourseRepository;
    CourseMapper courseMapper;
    UserRepository userRepository;
    OrganizationRepository organizationRepository;
    CourseRepository courseRepository;

    public Page<Course> getOrgCourse(Long id, CourseSearchCriteria criteria, Pageable pageable) {
        Specification<CourseEntity> spec = Specification
                .where(CourseSpecification.belongsToOrganization(id))
                .and(CourseSpecification.withCriteria(criteria));

        Page<CourseEntity> entityPage = courseRepository.findAll(spec, pageable);

        if (entityPage.isEmpty())
            return entityPage.map(c -> null); // giữ nguyên logic bạn có sẵn, dù có thể đơn giản hơn (xem lưu ý bên dưới)

        var courses = entityPage.getContent();
        var teacherIds = courses.stream().map(CourseEntity::getTeacherId).distinct().toList();

        Map<Long, UserEntity> teacherMap = userRepository.findAllById(teacherIds)
                .stream().collect(Collectors.toMap(UserEntity::getId, t -> t));

        OrganizationEntity org = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tổ chức không xác định"));

        return entityPage.map(courseEntity -> {
            UserEntity teacher = teacherMap.get(courseEntity.getTeacherId());
            return courseMapper.toDto(
                    courseEntity,
                    teacher != null ? teacher.getFullname() : "N/A",
                    id,
                    org.getName()
            );
        });
    }
}