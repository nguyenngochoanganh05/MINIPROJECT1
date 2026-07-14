package com.example.mini1_BE.repository.kafka.consumer;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.example.mini1_BE.enums.NotificationType;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.context.annotation.PropertySource;
import org.springframework.messaging.Message;
import org.springframework.stereotype.Component;

import java.util.function.Consumer;
@Component
@RequiredArgsConstructor
@PropertySource("classpath:events/consumer/course-approved-consumer.properties")
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class CourseApprovedConsumer
        implements Consumer<Message<CourseApprovedEvent>>
{
    NotificationRepository notificationRepository;
    @Override
    public void accept(Message<CourseApprovedEvent> message) {
        CourseApprovedEvent event = message.getPayload();
        // 1. Lưu thông báo vào DB
        if (event == null) return;
        NotificationEntity notification;
        if (event.getIsPublised()) {
            notification = NotificationEntity.builder()
                    .senderId(event.getAdminId())
                    .receiverId(event.getTeacherId())
                    .title("Khóa học đã được phê duyệt")
                    .content("Khóa học \"" + event.getCourseTitle() + "\" đã được duyệt.")
                    .type(NotificationType.COURSE_APPROVED)
                    .referenceId(event.getCourseId())
                    .isRead(false)
                    .build();
        } else {
            notification = NotificationEntity.builder()
                    .senderId(event.getAdminId())
                    .receiverId(event.getTeacherId()) //thiếu senderID
                    .title("Khóa học đã được phê duyệt")
                    .content("Khóa học \"" + event.getCourseTitle() + "\" không được duyệt.")
                    .type(NotificationType.COURSE_REJECTED)
                    .referenceId(event.getCourseId())
                    .isRead(false)
                    .build();
        }
        notificationRepository.save(notification);

        // 2. Publish qua MQTT (Sử dụng interface bạn đã viết)
//        notificationPublisher.publishToTeacher(event);
    }
}
