package com.example.mini1_BE.service.course;

import com.example.kafka.producer.course.CourseApprovedEventProducer;
import com.example.kafka.producer.course.CourseCreatedEventProducer;
import com.example.mini1_BE.dto.course.ChangeStatus;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.enums.CourseStatus;
import com.example.mini1_BE.enums.NotificationType;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseMapper;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.service.minio.FileMetadataUseCaseService;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.google.protobuf.Timestamp;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseCommandService {
    CourseMapper courseMapper;
    CourseRepository courseRepository;
    OrganizationRepository organizationRepository;
    OrganizationUserRepository organizationUserRepository;
    OrganizationCourseRepository organizationCourseRepository;
    UserRepository userRepository;
    NotificationRepository notificationRepository;
    CourseCreatedEventProducer eventProducer;
    CourseApprovedEventProducer approvedEventProducer;
    FileMetadataUseCaseService fileMetadataUseCaseService;
    @Transactional
    Course create(Course course, MultipartFile thumbnail, MultipartFile video){
        String thumbnailPath = fileMetadataUseCaseService.uploadMultipart(thumbnail.getOriginalFilename(),thumbnail,"my-bucket1");
        String videoPath = null;
        if (video != null && !video.isEmpty()) {
            videoPath = fileMetadataUseCaseService.uploadMultipart(video.getOriginalFilename(),video, "my-bucket1");
        }
        OrganizationUserEntity organizationUserEntity = organizationUserRepository.findByUserId(course.teacherId());

        CourseEntity courseEntity = courseMapper.toEntity(course);
        courseEntity.setThumbnail(thumbnailPath);
        courseEntity.setVideo(videoPath);
        courseEntity.setStatus(CourseStatus.DRAFT);
        CourseEntity savedCourse = courseRepository.save(courseEntity);
        OrganizationCourseEntity organizationCourseEntity = OrganizationCourseEntity.builder()
                .organizationId(organizationUserEntity.getOrganizationId())
                .courseId(savedCourse.getId())
                .build();
        organizationCourseRepository.save(organizationCourseEntity);
        UserEntity userEntity = userRepository.findById(course.teacherId())
                .orElseThrow(()->new RuntimeException("Không tìm thấy giáo viên"));
        OrganizationEntity organizationEntity = organizationRepository.findById(organizationCourseEntity.getOrganizationId())
                .orElseThrow(()-> new RuntimeException("Không tìm thấy tổ chức"));
//        List<Long> adminIds = organizationUserRepository.findAllAdminIdsByOrganizationId(organizationCourseEntity.getOrganizationId());
//        for (Long adminId : adminIds) {
//            NotificationEntity notification = NotificationEntity.builder()
//                    .senderId(savedCourse.getTeacherId())
//                    .receiverId(adminId)
//                    .title("Khóa học mới cần phê duyệt")
//                    .content("Khóa học \"" + savedCourse.getTitle() + "\" đang chờ phê duyệt.")
//                    .type(NotificationType.COURSE_CREATED)
//                    .referenceId(savedCourse.getId())
//                    .isRead(false)
//                    .build();
//            notificationRepository.save(notification);
//        }
        eventProducer.send(CourseCreatedEvent.newBuilder()
                .setCourseId(savedCourse.getId())
                .setTeacherId(savedCourse.getTeacherId())
                .setOrganizationId(organizationCourseEntity.getOrganizationId())
                .setCourseTitle(savedCourse.getTitle())
                .setCreatedAt(CourseCommandService.convertToTimestamp(savedCourse.getCreatedAt()))
                .build());
        return courseMapper.toDto(savedCourse,userEntity.getFullname(),organizationEntity.getId(), organizationEntity.getName());
    }

    @Transactional
    void update (Long id, Course course){
        CourseEntity existing = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy Khóa học với ID: " + id) );
        courseMapper.updateDtotoEntity(course,existing);
        courseRepository.save(existing);
    }

    @Transactional
    void delete (Long id){
        if (!courseRepository.existsById(id))
            throw new RuntimeException("Không tìm thấy Khóa học với ID: " + id);
        courseRepository.deleteById(id);
    }
    @Transactional
    public static Timestamp convertToTimestamp(LocalDateTime localDateTime) {
        long seconds = localDateTime.toEpochSecond(ZoneOffset.UTC);
        int nanos = localDateTime.getNano();
        return Timestamp.newBuilder().setSeconds(seconds).setNanos(nanos).build();
    }

    @Transactional
    public void changeCourseStatus(Long id, ChangeStatus request) {
        CourseEntity existing = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy Khóa học với ID: " + id) );
        existing.setStatus(request.status());
        CourseEntity savedCourse = courseRepository.save(existing);
//            NotificationEntity notification = NotificationEntity.builder()
//                    .senderId(request.senderId())
//                    .receiverId(savedCourse.getTeacherId())
//                    .title(savedCourse.getTitle())
//                    .content("Khóa học\"" + savedCourse.getTitle() + "\" đã được phê duyệt.")
//                    .type((CourseStatus.PUBLISHED.equals(request.status())) ? NotificationType.COURSE_APPROVED : NotificationType.COURSE_REJECTED)
//                    .referenceId(id)
//                    .isRead(false)
//                    .build();
//            notificationRepository.save(notification);
            approvedEventProducer.send(CourseApprovedEvent.newBuilder()
                    .setCourseId(id)
                    .setTeacherId(savedCourse.getTeacherId())
                    .setAdminId(request.senderId())
                    .setCourseTitle(savedCourse.getTitle())
                    .setIsPublised(CourseStatus.PUBLISHED.equals(request.status()))
                    .setReason(request.reason())
                    .setApprovedAt(CourseCommandService.convertToTimestamp(savedCourse.getUpdatedAt()))
                    .build());
    }
}
