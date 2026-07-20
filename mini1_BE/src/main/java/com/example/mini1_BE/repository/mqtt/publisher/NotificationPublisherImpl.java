package com.example.mini1_BE.repository.mqtt.publisher;

import com.example.mini1_BE.enums.NotificationType;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.mqtt.dto.NotificationMessage;
import com.example.mini1_BE.repository.mqtt.topic.MqttTopic;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;

import com.hoanganh.protobuf.eduplatform.domain.event.CreatedEnrollEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.integration.support.MessageBuilder;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.MessageHandler;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class NotificationPublisherImpl implements NotificationPublisher{
    MessageHandler mqttOutboundHandler;
    ObjectMapper objectMapper;
    OrganizationUserRepository organizationUserRepository;
    NotificationRepository notificationRepository;
    CourseRepository courseRepository;

    @Override
    @Transactional
    public void publishToAdmin(CourseCreatedEvent event) {
        if (event == null) return;

        List<Long> adminIds = organizationUserRepository.findAllAdminIdsByOrganizationId(event.getOrganizationId());
        String title = "Khóa học mới cần phê duyệt";
        String content = "Khóa học \"" + event.getCourseTitle() + "\" đang chờ phê duyệt.";

        for (Long adminId : adminIds) {
            NotificationEntity notification = NotificationEntity.builder()
                    .senderId(event.getTeacherId())
                    .receiverId(adminId)
                    .title(title)
                    .content(content)
                    .type(NotificationType.COURSE_CREATED)
                    .referenceId(event.getCourseId())
                    .isRead(false)
                    .build();
            notificationRepository.save(notification);

            NotificationMessage message = NotificationMessage.builder()
                    .senderId(event.getTeacherId())
                    .receiverId(adminId)
                    .title(title)
                    .content(content)
                    .type("COURSE_CREATED")
                    .referenceId(event.getCourseId())
                    .build();

            // Lỗi MQTT (nếu có) được nuốt bên trong publish(), không ảnh hưởng transaction DB
            publish(MqttTopic.userTopic(adminId), message);
        }
    }

    @Override
    @Transactional
    public void publishToTeacher(CourseApprovedEvent event) {
        if (event == null) return;

        String title;
        String content;
        NotificationType type;

        if (event.getIsPublised()) {
            title = "Khóa học đã được phê duyệt";
            content = "Khóa học \"" + event.getCourseTitle() + "\" đã được duyệt.";
            type = NotificationType.COURSE_APPROVED;
        } else {
            title = "Khóa học không được phê duyệt";
            content = "Khóa học \"" + event.getCourseTitle() + "\" không được duyệt.";
            type = NotificationType.COURSE_REJECTED;
        }

        NotificationEntity notification = NotificationEntity.builder()
                .senderId(event.getAdminId())
                .receiverId(event.getTeacherId())
                .title(title)
                .content(content)
                .type(type)
                .referenceId(event.getCourseId())
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        NotificationMessage message = NotificationMessage.builder()
                .senderId(event.getAdminId())
                .receiverId(event.getTeacherId())
                .title(title)
                .content(content)
                .type(type.name())
                .referenceId(event.getCourseId())
                .build();

        publish(MqttTopic.userTopic(event.getTeacherId()), message);
    }

    @Override
    public void publishToAdmin(CreatedEnrollEvent event) {
        if (event == null) return;
        List<Long> adminIds = organizationUserRepository.findAllAdminIdsByOrganizationId(event.getOrganizationId());
        CourseEntity courseEntity = courseRepository.findById(event.getCourseId())
                .orElseThrow(()->new RuntimeException("Không tìm thấy khóa học"));
        String title = "Có đơn đăng ký mới cần phê duyệt";
        String content = "Đơn đăng ký khóa học \"" + courseEntity.getTitle() + "\" đang chờ phê duyệt.";

        for (Long adminId : adminIds) {
            NotificationEntity notification = NotificationEntity.builder()
                    .senderId(event.getUserId())
                    .receiverId(adminId)
                    .title(title)
                    .content(content)
                    .type(NotificationType.COURSE_ENROLLED)
                    .referenceId(event.getCourseId())
                    .isRead(false)
                    .build();
            notificationRepository.save(notification);

            NotificationMessage message = NotificationMessage.builder()
                    .senderId(event.getUserId())
                    .receiverId(adminId)
                    .title(title)
                    .content(content)
                    .type("COURSE_ENROLLED")
                    .referenceId(event.getCourseId())
                    .build();

            // Lỗi MQTT (nếu có) được nuốt bên trong publish(), không ảnh hưởng transaction DB
            publish(MqttTopic.userTopic(adminId), message);
        }
    }

    @Override
    public void publishToTeacher(EnrollApprovedEvent event) {
        if (event == null) return;
        String title;
        String content;
        NotificationType type;
        CourseEntity courseEntity = courseRepository.findById(event.getCourseId())
                .orElseThrow(()-> new RuntimeException("Không tìm thấy khóa học"));
        if (event.getIsApproved()) {
            title = "Đơn đăng ký khóa học đã được phê duyệt";
            content = "Đơn đăng ký khóa học \"" + courseEntity.getTitle() + "\" đã được duyệt.";
            type = NotificationType.COURSE_ENROLLED_APPROVED;
        } else {
            title = "Đơn đăng ký khóa học không được phê duyệt";
            content = "Đơn đăng ký khóa học \"" + courseEntity.getTitle() + "\" không được duyệt.";
            type = NotificationType.COURSE_ENROLLED_REJECTED;
        }

        NotificationEntity notification = NotificationEntity.builder()
                .senderId(event.getAdminId())
                .receiverId(event.getUserId())
                .title(title)
                .content(content)
                .type(type)
                .referenceId(event.getCourseId())
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        NotificationMessage message = NotificationMessage.builder()
                .senderId(event.getAdminId())
                .receiverId(event.getUserId())
                .title(title)
                .content(content)
                .type(type.name())
                .referenceId(event.getCourseId())
                .build();

        publish(MqttTopic.userTopic(event.getUserId()), message);
    }

    /**
     * Publish MQTT best-effort: lỗi ở đây (broker down, serialize fail...)
     * chỉ được LOG, không được ném ra ngoài — vì không được phép làm rollback
     * việc lưu notification vào DB, vốn là nguồn dữ liệu chính (source of truth).
     */
    private void publish(String topic, NotificationMessage message) {
        try {
            String payload = objectMapper.writeValueAsString(message);
            mqttOutboundHandler.handleMessage(
                    MessageBuilder
                            .withPayload(payload)
                            .setHeader("mqtt_topic", topic)
                            .build()
            );
        } catch (Exception e) {
            log.error("Không thể publish MQTT tới topic {}: {}", topic, e.getMessage(), e);
        }
    }
}
