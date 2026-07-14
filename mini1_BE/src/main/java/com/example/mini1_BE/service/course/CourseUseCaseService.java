package com.example.mini1_BE.service.course;

import com.example.mini1_BE.dto.course.ChangeStatus;
import com.example.mini1_BE.dto.course.Course;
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

    @Transactional
    public Page<Course> findAll(String search, Pageable pageable){
        return courseQueryService.findAll(search, pageable);
    }

    @Transactional
    public Page<Course> findByTeacherId(Long teacherId, Pageable pageable) {
        return courseQueryService.findByTeacherId(teacherId,pageable);
    }
    @Transactional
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

    @Transactional
    public Page<Course> findPublish(String search, Pageable pageable) {
        return courseQueryService.findPublish(search, pageable);
    }
}
