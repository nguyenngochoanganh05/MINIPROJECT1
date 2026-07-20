package com.example.mini1_BE.repository.kafka.consumer.course;
import com.example.mini1_BE.enums.NotificationType;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.mqtt.publisher.NotificationPublisher;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.PropertySource;
import org.springframework.messaging.Message;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.function.Consumer;
@Component
@Slf4j
@RequiredArgsConstructor
@PropertySource("classpath:events/consumer/course/course-created-consumer.properties")
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseCreatedConsumer
        implements Consumer<Message<CourseCreatedEvent>> {
//    static final Long SYSTEM_ADMIN_ID = 1L;
//    NotificationPublisher publisher;
//    OrganizationUserRepository organizationUserRepository;
//    NotificationRepository notificationRepository;
//    @Override
//    public void accept(Message<CourseCreatedEvent> message) {
//        CourseCreatedEvent event = message.getPayload();
//        // Kiểm tra null để tránh lỗi hệ thống
//        if (event == null) return;
//        List<Long> adminIds = organizationUserRepository.findAllAdminIdsByOrganizationId(event.getOrganizationId());
//
//        List<NotificationEntity> notifications = adminIds.stream()
//                .map(adminId -> NotificationEntity.builder()
//                        .senderId(event.getTeacherId())
//                        .receiverId(adminId) //thiếu senderID
//                        .title("Khóa học mới: " + event.getCourseTitle())
//                        .content("Vui lòng xem xét khóa học mới.")
//                        .type(NotificationType.COURSE_CREATED)
//                        .referenceId(event.getCourseId())
//                        .isRead(false)
//                        .build())
//                .toList();
//        if (!notifications.isEmpty()) {
//            notificationRepository.saveAll(notifications);
//        }
////        publisher.publishToAdmin(event);
//    }
    NotificationPublisher publisher;

    @Override
    public void accept(Message<CourseCreatedEvent> message) {
        CourseCreatedEvent event = message.getPayload();
        if (event == null) {
            log.warn("Nhận được CourseCreatedEvent rỗng, bỏ qua.");
            return;
        }
        publisher.publishToAdmin(event);
    }
}
