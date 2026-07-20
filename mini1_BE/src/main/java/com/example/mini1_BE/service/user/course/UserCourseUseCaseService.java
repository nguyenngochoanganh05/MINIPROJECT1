package com.example.mini1_BE.service.user.course;


import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.course.ChangeEnrollStatus;
import com.example.mini1_BE.dto.user.course.UserCourse;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class UserCourseUseCaseService {
    UserCourseCommandService userCourseCommandService;
    UserCourseQueryService userCourseQueryService;
    
    @Transactional
    public UserCourse create( UserCourse  userCourse){
        return userCourseCommandService.create(userCourse);
    }

    @Transactional(readOnly = true)
    public Page<UserCourse> findAll(String search, Pageable pageable){
        return userCourseQueryService.findAll(search, pageable);
    }
    @Transactional(readOnly = true)
    public UserCourse findById(Long id){
        return userCourseQueryService.findById(id);
    }

    @Transactional(readOnly = true)
    public Page<Course> findByIdUserId(Long userId, Pageable pageable){
        return userCourseQueryService.findByIdUserId(userId, pageable);
    }

    @Transactional (readOnly = true)
    public Page<User> findByIdCourseId(Long courseId, Pageable pageable){
        return userCourseQueryService.findByIdCourseId(courseId, pageable);
    }

    @Transactional
    public void update(Long userId,Long courseId,UserCourse userRequest){
        userCourseCommandService.update(userId,courseId,userRequest);
    }

    @Transactional
    public void delete(Long userId,Long courseId){
        userCourseCommandService.delete(userId,courseId);
    }

    @Transactional
    public void changeEnrollStatus(Long courseId, ChangeEnrollStatus status) {
        userCourseCommandService.changeEnrollStatus(courseId,status);
    }
}
