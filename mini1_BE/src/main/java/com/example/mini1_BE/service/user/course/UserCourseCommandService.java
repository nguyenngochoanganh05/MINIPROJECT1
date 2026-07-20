package com.example.mini1_BE.service.user.course;

import com.example.kafka.producer.enroll.EnrollApprovedEventProducer;
import com.example.kafka.producer.enroll.EnrollCreatedEventProducer;
import com.example.mini1_BE.dto.user.course.ChangeEnrollStatus;
import com.example.mini1_BE.dto.user.course.UserCourse;
import com.example.mini1_BE.enums.CourseRegisterStatus;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import com.example.mini1_BE.repository.database.user.course.UserCourseEntity;
import com.example.mini1_BE.repository.database.user.course.UserCourseMapper;
import com.example.mini1_BE.repository.database.user.course.UserCourseRepository;
import com.google.protobuf.Timestamp;
import com.hoanganh.protobuf.eduplatform.domain.event.CreatedEnrollEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserCourseCommandService {
    UserCourseRepository userCourseRepository;
    UserCourseMapper userCourseMapper;
    EnrollCreatedEventProducer enrollCreatedEventProducer;
    EnrollApprovedEventProducer enrollApprovedEventProducer;
    OrganizationCourseRepository organizationCourseRepository;
    CourseRepository courseRepository;
    public UserCourse create(UserCourse userCourse){
        UserCourseEntity entity = userCourseMapper.toEntity(userCourse);
        boolean exists = userCourseRepository.existsByUserIdAndCourseId(entity.getUserId(), entity.getCourseId());

        if (exists) {
            throw new RuntimeException("Học viên đã đăng ký khóa học này rồi!");
        }
        entity.setStatus(CourseRegisterStatus.PENDING);
        UserCourseEntity saved = userCourseRepository.save(entity);
        OrganizationCourseEntity organizationCourseEntity = organizationCourseRepository.findByCourseId(userCourse.courseId())
                .orElseThrow(()-> new RuntimeException("Không tìm thấy tổ chức"));
        enrollCreatedEventProducer.send(CreatedEnrollEvent.newBuilder()
                .setCourseId(entity.getCourseId())
                .setUserId(entity.getUserId())
                .setOrganizationId(organizationCourseEntity.getOrganizationId())
                .setCreatedAt(UserCourseCommandService.convertToTimestamp(saved.getCreatedAt()))
                .build());
        CourseEntity course = courseRepository.findById(entity.getCourseId())
                .orElseThrow(()->new RuntimeException("Không tìm thấy khóa học"));
        return userCourseMapper.toDto(saved, course.getTitle() );
    }

    public void update(Long userId, Long courseId, UserCourse userCourse){
        UserCourseEntity existing = userCourseRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy lượt đăng ký học phù hợp"));
        userCourseMapper.updateDtoToEntity(userCourse,existing);
        userCourseRepository.save(existing);
    }

    public void delete(Long userId,Long courseId){
        UserCourseEntity existing = userCourseRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy lượt đăng ký học để xóa"));
        userCourseRepository.delete(existing);
    }

    public static Timestamp convertToTimestamp(LocalDateTime localDateTime) {
        long seconds = localDateTime.toEpochSecond(ZoneOffset.UTC);
        int nanos = localDateTime.getNano();
        return Timestamp.newBuilder().setSeconds(seconds).setNanos(nanos).build();
    }

    public void changeEnrollStatus(Long courseId, ChangeEnrollStatus request) {
        UserCourseEntity userCourseEntity = userCourseRepository.findByUserIdAndCourseId(request.userId(),courseId)
                .orElseThrow(()->new RuntimeException("Không tìm thấy người dùng"));
        userCourseEntity.setStatus(request.status());
        UserCourseEntity saved = userCourseRepository.save(userCourseEntity);
        enrollApprovedEventProducer.send(EnrollApprovedEvent.newBuilder()
                .setEnrollmentId(saved.getId())
                .setCourseId(courseId)
                .setUserId(request.userId())
                .setAdminId(request.senderId())
                .setIsApproved(CourseRegisterStatus.APPROVED.equals(request.status()))
                .setReason(request.reason()).build());
    }
}
