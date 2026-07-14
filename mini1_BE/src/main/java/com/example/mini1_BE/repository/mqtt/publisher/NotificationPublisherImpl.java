package com.example.mini1_BE.repository.mqtt.publisher;

import com.example.mini1_BE.enums.NotificationType;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.mqtt.dto.NotificationMessage;
import com.example.mini1_BE.repository.mqtt.topic.MqttTopic;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
//import com.hoanganh.protobuf.eduplatform.domain.event.CourseRejectedEvent;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.integration.support.MessageBuilder;
import org.springframework.messaging.MessageChannel;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class NotificationPublisherImpl implements NotificationPublisher{
    MessageChannel mqttOutboundChannel;

//    ObjectMapper objectMapper;
    OrganizationUserRepository organizationUserRepository;
    NotificationRepository notificationRepository;
    @Override
    @Transactional
    public void publishToAdmin(CourseCreatedEvent event) {
        List<Long> adminIds = organizationUserRepository.findAllAdminIdsByOrganizationId(event.getOrganizationId());

        // 2. Loop để gửi thông báo
        for (Long adminId : adminIds) {
            NotificationEntity notification = NotificationEntity.builder()
                    .receiverId(adminId)
                    .title("Khóa học mới cần phê duyệt")
                    .content("Khóa học \"" + event.getCourseTitle() + "\" đang chờ phê duyệt.")
                    .type(NotificationType.COURSE_CREATED)
                    .referenceId(event.getCourseId())
                    .isRead(false)
                    .build();
            notificationRepository.save(notification);
            NotificationMessage message = NotificationMessage.builder()
                    .receiverId(adminId) // Gán đúng ID người nhận
                    .title("Khóa học mới cần phê duyệt")
                    .content("Khóa học \"" + event.getCourseTitle() + "\" đang chờ phê duyệt.")
                    .type("COURSE_CREATED")
                    .referenceId(event.getCourseId())
                    .build();

            // Gửi vào topic cá nhân của từng admin (Khuyên dùng)
            publish("notification/user/" + adminId, message);
        }
    }
    @Override
    public void publishToTeacher(CourseApprovedEvent event) {
        NotificationMessage message = NotificationMessage.builder()
                .receiverId(event.getTeacherId())
                .title("Khóa học được phê duyệt")
                .content("Khóa học \"" + event.getCourseTitle() + "\" đã được phê duyệt.")
                .type("COURSE_APPROVED")
                .referenceId(event.getCourseId())
                .build();
        publish(MqttTopic.TEACHER_NOTIFICATION, message);
    }
//
//    @Override
//    public void publishToTeacher(CourseRejectedEvent event) {
//        NotificationMessage message = NotificationMessage.builder()
//                .receiverId(event.getTeacherId())
//                .title("Khóa học bị từ chối")
//                .content("Khóa học \"" + event.getCourseTitle()
//                        + "\" bị từ chối. Lý do: " + event.getReason())
//                .type("COURSE_REJECTED")
//                .referenceId(event.getCourseId())
//                .build();
//        publish(MqttTopic.TEACHER_NOTIFICATION, message);
//    }

    private void publish(String topic, NotificationMessage message) {
        try {
//            mqttOutboundChannel.send(
//                    MessageBuilder
//                            .withPayload(objectMapper.writeValueAsString(message))
//                            .setHeader("mqtt_topic", topic)
//                            .build()
//            );
        } catch (Exception e) {
            throw new RuntimeException("Không thể publish MQTT", e);
        }
    }
}
