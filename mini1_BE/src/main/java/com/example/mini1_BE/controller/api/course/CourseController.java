package com.example.mini1_BE.controller.api.course;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.ChangeStatusRequest;
import com.example.mini1_BE.controller.api.course.models.CourseModelMapper;
import com.example.mini1_BE.controller.api.course.models.CourseRequest;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.dto.course.ChangeStatus;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.service.course.CourseUseCaseService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@Slf4j
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseController implements CourseApi {

    CourseUseCaseService courseUseCaseService;
    CourseModelMapper courseModelMapper;

    @Override
    public ValueResponse<CourseResponse> create (CourseRequest courseRequest, MultipartFile thumbnail, MultipartFile video){
        log.info(
                "Đang tạo khóa học {} ", courseRequest.title());
        Course course = courseModelMapper.toDto(courseRequest);
        CourseResponse courseResponse = courseModelMapper.toModel(courseUseCaseService.create(course, thumbnail, video));
        return ValueResponse.of(courseResponse);
    }

    @Override
    public Paging<CourseResponse> findAll(String search, int page, int size){
        Pageable pageable = PageRequest.of(page - 1, size);
//        List<Course> courses = courseUseCaseService.findAll(search);
//        List<CourseResponse> list = courseModelMapper.toModels(courses);
        Page<Course> coursePage = courseUseCaseService.findAll(search, pageable);

        List<CourseResponse> responses =
                courseModelMapper.toModels(coursePage.getContent());

        return Paging.fromSpringPage(coursePage.map(courseModelMapper::toModel), responses);    }

    @Override
    public Paging<CourseResponse> findPublish(String search, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Course> coursePage = courseUseCaseService.findPublish(search, pageable);

        List<CourseResponse> responses =
                courseModelMapper.toModels(coursePage.getContent());

        return Paging.fromSpringPage(coursePage.map(courseModelMapper::toModel), responses);
    }

    @Override
    public Paging<CourseResponse> findByTeacherId(Long teacherId, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Course> coursePage = courseUseCaseService.findByTeacherId(teacherId, pageable);
        List<CourseResponse> responses = courseModelMapper.toModels(coursePage.getContent());
        return Paging.fromSpringPage(coursePage.map(courseModelMapper::toModel),responses);
    }

    @Override
    public ValueResponse<CourseResponse> findById(Long id){
        Course course = courseUseCaseService.findById(id);
        CourseResponse courseResponse = courseModelMapper.toModel(course);
        return ValueResponse.of(courseResponse);
    }

    @Override
    public ValueResponse<Void> update (Long id, CourseRequest courseRequest){
        log.info("Đang cập nhật khóa học có id:{}",id);
        Course course = courseModelMapper.toDto(courseRequest);
        courseUseCaseService.update(id, course);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> delete(Long id ){
        log.info("Đang xóa khóa học có id:{}",id);
        courseUseCaseService.delete(id);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> changeCourseStatus(Long id, @Valid ChangeStatusRequest changeStatusRequest) {
        ChangeStatus request = courseModelMapper.toDtoStatus(changeStatusRequest);
        courseUseCaseService.changeCourseStatus(id, request);
        return ValueResponse.of(null);
    }
}
