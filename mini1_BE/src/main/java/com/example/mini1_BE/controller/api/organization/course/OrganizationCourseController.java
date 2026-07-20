package com.example.mini1_BE.controller.api.organization.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseModelMapper;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import com.example.mini1_BE.enums.CourseStatus;
import com.example.mini1_BE.service.organization.course.OrganizationCourseUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PACKAGE, makeFinal = true)
public class OrganizationCourseController implements OrganizationCourseApi{
    CourseModelMapper courseModelMapper;
    OrganizationCourseUseCaseService organizationCourseUseCaseService;
    @Override
    public Paging<CourseResponse> getOrgCourse(Long organizationId, Long teacherId, String title, CourseStatus status, LocalDateTime createdFrom, LocalDateTime createdTo, String sort, int page, int size) {
        Sort sorting = Sort.unsorted();
        if (sort != null && !sort.isEmpty()) {
            String[] parts = sort.split(",");
            String property = parts[0];
            // Mặc định là ASC nếu không có phần thứ 2 hoặc không phải desc
            Sort.Direction direction = (parts.length > 1 && "desc".equalsIgnoreCase(parts[1]))
                    ? Sort.Direction.DESC : Sort.Direction.ASC;
            sorting = Sort.by(direction, property);
        }
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size, sorting);
        CourseSearchCriteria criteria = new CourseSearchCriteria(
                title, status, teacherId, null, null, null, createdFrom, createdTo
        );
        Page<Course> coursePage = organizationCourseUseCaseService.getOrgCourse(organizationId,criteria,pageable);
        List<CourseResponse> list = courseModelMapper.toModels(coursePage.getContent());
        return Paging.fromSpringPage(coursePage.map(courseModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<Void> deleteCourse(Long id) {
        organizationCourseUseCaseService.deleteCourse(id);
        return ValueResponse.of(null);
    }
}
