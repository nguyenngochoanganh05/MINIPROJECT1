package com.example.mini1_BE.service.course;

import com.example.mini1_BE.dto.course.ChangeStatus;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseUseCaseService {
    CourseCommandService courseCommandService;
    CourseQueryService courseQueryService;

    @Transactional
    public Course create(Course request, MultipartFile thumbnail, MultipartFile video){
        return courseCommandService.create(request, thumbnail, video);
    }

    @Transactional (readOnly = true)
    public Page<Course> findAll(CourseSearchCriteria criteria, Pageable pageable){
        return courseQueryService.findAll(criteria, pageable);
    }

    @Transactional (readOnly = true)
    public Page<Course> findPublic(CourseSearchCriteria criteria, Pageable pageable) {
        return courseQueryService.findPublic(criteria, pageable);
    }

    @Transactional (readOnly = true)
    public Page<Course> findByTeacherId(Long teacherId, CourseSearchCriteria criteria , Pageable pageable) {
        return courseQueryService.findByTeacherId(teacherId, criteria, pageable);
    }
    @Transactional (readOnly = true)
    public Course findById(Long Id){
        return courseQueryService.findById(Id);
    }

    @Transactional
    public void update(Long Id, Course request){
        courseCommandService.update(Id, request);
    }

    @Transactional
    public void delete(Long Id){
        courseCommandService.delete(Id);
    }

    @Transactional
    public void changeCourseStatus(Long id, ChangeStatus request) {
        courseCommandService.changeCourseStatus(id, request);
    }


}
