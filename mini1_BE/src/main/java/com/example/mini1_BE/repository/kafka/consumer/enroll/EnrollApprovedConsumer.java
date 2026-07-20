package com.example.mini1_BE.repository.kafka.consumer.enroll;

import com.example.mini1_BE.repository.mqtt.publisher.NotificationPublisher;
import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.PropertySource;
import org.springframework.messaging.Message;
import org.springframework.stereotype.Component;

import java.util.function.Consumer;

@Slf4j
@Component
@RequiredArgsConstructor
@PropertySource("classpath:events/consumer/enroll/enroll-approved-consumer.properties")
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class EnrollApprovedConsumer
    implements Consumer<Message<EnrollApprovedEvent>> {
    NotificationPublisher publisher;

    @Override
    public void accept(Message<EnrollApprovedEvent> message) {
        EnrollApprovedEvent event = message.getPayload();
        if (event == null) {
            log.warn("Nhận được CourseApprovedEvent rỗng, bỏ qua.");
            return;
        }
        publisher.publishToTeacher(event);
    }
}
