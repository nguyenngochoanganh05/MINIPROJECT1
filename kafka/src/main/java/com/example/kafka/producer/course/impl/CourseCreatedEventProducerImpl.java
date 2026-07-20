package com.example.kafka.producer.course.impl;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
import com.example.kafka.producer.course.CourseCreatedEventProducer;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.messaging.Message;
import org.springframework.messaging.support.GenericMessage;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseCreatedEventProducerImpl implements CourseCreatedEventProducer {
    StreamBridge streamBridge;
    @Override
    public void send(CourseCreatedEvent event) {
        Message<CourseCreatedEvent> message =
                new GenericMessage<>(event);
        log.info("Producing course created event : {}", message);
        streamBridge.send(TOPIC, message);
        log.info("Send successful");
    }
}
