package com.example.mini1_BE.service.user.course;

import com.example.mini1_BE.dto.user.course.UserCourse;
import com.example.mini1_BE.enums.CourseRegisterStatus;
import com.example.mini1_BE.repository.database.user.course.UserCourseEntity;
import com.example.mini1_BE.repository.database.user.course.UserCourseMapper;
import com.example.mini1_BE.repository.database.user.course.UserCourseRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserCourseCommandService {
    UserCourseRepository userCourseRepository;
    UserCourseMapper userCourseMapper;

    public UserCourse create(UserCourse userCourse){
        UserCourseEntity entity = userCourseMapper.toEntity(userCourse);
        boolean exists = userCourseRepository.existsByUserIdAndCourseId(entity.getUserId(), entity.getCourseId());

        if (exists) {
            throw new RuntimeException("Học viên đã đăng ký khóa học này rồi!");
        }
        entity.setStatus(CourseRegisterStatus.REGISTERED);
        entity.setRegistationDate(LocalDateTime.now());
        UserCourseEntity saved = userCourseRepository.save(entity);
        return userCourseMapper.toDto(saved);
    }

    public void update(Long userId, Long courseId, UserCourse userCourse){
        UserCourseEntity existing = userCourseRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy lượt đăng ký học phù hợp"));
        userCourseMapper.updateDtoToEntity(userCourse,existing);
        userCourseRepository.save(existing);
    }

    @Transactional
    public void delete(Long userId,Long courseId){
        UserCourseEntity existing = userCourseRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy lượt đăng ký học để xóa"));
        userCourseRepository.delete(existing);
    }
}
