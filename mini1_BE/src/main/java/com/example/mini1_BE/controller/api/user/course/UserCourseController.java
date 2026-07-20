package com.example.mini1_BE.controller.api.user.course;

import com.example.mini1_BE.common.ListResponse;
import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.course.models.CourseModelMapper;
import com.example.mini1_BE.controller.api.course.models.CourseResponse;
import com.example.mini1_BE.controller.api.user.course.models.ChangeEnrollStatusRequest;
import com.example.mini1_BE.controller.api.user.course.models.UserCourseModelMapper;
import com.example.mini1_BE.controller.api.user.course.models.UserCourseRequest;
import com.example.mini1_BE.controller.api.user.course.models.UserCourseResponse;
import com.example.mini1_BE.controller.api.user.models.UserModelMapper;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.course.ChangeEnrollStatus;
import com.example.mini1_BE.dto.user.course.UserCourse;
import com.example.mini1_BE.service.user.course.UserCourseUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserCourseController implements UserCourseApi {
    UserCourseModelMapper userCourseModelMapper;
    UserCourseUseCaseService userCourseUseCaseService;
    UserModelMapper userModelMapper;
    CourseModelMapper courseModelMapper;

    @Override
    public ValueResponse<UserCourseResponse> create(UserCourseRequest userCourseRequest){
        UserCourse userCourse=userCourseModelMapper.toDto(userCourseRequest);
        UserCourseResponse userCourseResponse = userCourseModelMapper.toModel(userCourseUseCaseService.create(userCourse));
        return ValueResponse.of(userCourseResponse);
    }

    @Override
    public Paging<UserCourseResponse> findAll(String search, int page, int size){
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<UserCourse> userCourses = userCourseUseCaseService.findAll(search, pageable);
        List<UserCourseResponse> responses = userCourseModelMapper.toModels(userCourses.getContent());
        return Paging.fromSpringPage(userCourses.map(userCourseModelMapper::toModel),responses);
    }

    @Override
    public ValueResponse<UserCourseResponse> findById(Long id){
        UserCourse userCourse = userCourseUseCaseService.findById(id);
        UserCourseResponse userCourseResponse = userCourseModelMapper.toModel(userCourse);
        return ValueResponse.of(userCourseResponse);
    }

    @Override
    public Paging<CourseResponse> findByIdUserId(Long userId, int page, int size){
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Course> userCourse = userCourseUseCaseService.findByIdUserId(userId, pageable);
        List<CourseResponse> list = courseModelMapper.toModels(userCourse.getContent());
        return Paging.fromSpringPage(userCourse.map(courseModelMapper::toModel),list);
    }

    @Override
    public Paging<UserResponse> findByIdCourseId(Long courseId, int page, int size){
        Pageable pageable = PageRequest.of(page - 1, size);

        Page<User> userCourses = userCourseUseCaseService.findByIdCourseId(courseId,pageable);
        List<UserResponse> list = userModelMapper.toModels(userCourses.getContent());
        return Paging.fromSpringPage(userCourses.map(userModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<Void> update(Long userId, Long courseId, UserCourseRequest userRequest){
        UserCourse userCourse = userCourseModelMapper.toDto(userRequest);
        userCourseUseCaseService.update(userId,courseId,userCourse);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> changeEnrollStatus(Long courseId, ChangeEnrollStatusRequest request) {
        ChangeEnrollStatus status = userCourseModelMapper.toDto(request);
        userCourseUseCaseService.changeEnrollStatus(courseId,status);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> delete(Long userId, Long courseId){
        userCourseUseCaseService.delete(userId,courseId);
        return ValueResponse.of(null);
    }
}
