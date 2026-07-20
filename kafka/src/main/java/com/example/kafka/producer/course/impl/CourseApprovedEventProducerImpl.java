package com.example.kafka.producer.course.impl;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.example.kafka.producer.course.CourseApprovedEventProducer;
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
public class CourseApprovedEventProducerImpl implements CourseApprovedEventProducer {
    StreamBridge streamBridge;

    @Override
    public void send(CourseApprovedEvent courseApprovedEvent) {
        Message<CourseApprovedEvent> message =
                new GenericMessage<>(courseApprovedEvent);
        log.info("Producing course approved event : {}", message);
        streamBridge.send(TOPIC, message);
        log.info("Send successful");
    }
}
