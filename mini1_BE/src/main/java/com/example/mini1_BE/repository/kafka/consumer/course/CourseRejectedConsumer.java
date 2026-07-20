//package com.example.mini1_BE.repository.kafka.consumer;
//
//import com.example.mini1_BE.enums.NotificationType;
//import com.example.mini1_BE.repository.database.notification.NotificationEntity;
//import com.example.mini1_BE.repository.database.notification.NotificationRepository;
//import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
//import com.example.mini1_BE.repository.mqtt.publisher.NotificationPublisher;
//import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
//import com.hoanganh.protobuf.eduplatform.domain.event.CourseRejectedEvent;
//import lombok.AccessLevel;
//import lombok.RequiredArgsConstructor;
//import lombok.experimental.FieldDefaults;
//import org.springframework.context.annotation.PropertySource;
//import org.springframework.messaging.Message;
//import org.springframework.stereotype.Component;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.List;
//import java.util.function.Consumer;
//@Component
//@RequiredArgsConstructor
//@PropertySource("classpath:events/consumer/course-rejected-consumer.properties")
//@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
//public class CourseRejectedConsumer implements Consumer<Message<CourseRejectedEvent>>{
//    NotificationRepository notificationRepository;
//    @Override
//    @Transactional
//    public void accept(Message<CourseRejectedEvent> message) {
//        CourseRejectedEvent event = message.getPayload();
//
//        // 1. Lưu thông báo vào DB
//        NotificationEntity notification = NotificationEntity.builder()
//                .receiverId(event.getTeacherId())
//                .title("Khóa học bị từ chối")
//                .content("Khóa học \"" + event.getCourseTitle() + "\" đã bị từ chối. Lý do: " + event.getReason())
//                .type(NotificationType.COURSE_REJECTED)
//                .referenceId(event.getCourseId())
//                .isRead(false)
//                .build();
//        notificationRepository.save(notification);
//
//        // 2. Publish qua MQTT (hoặc gửi thông báo real-time)
////        notificationPublisher.publishToTeacher(event);
//    }
//}
