package com.example.kafka.producer.enroll.impl;

import com.example.kafka.producer.enroll.EnrollCreatedEventProducer;
import com.hoanganh.protobuf.eduplatform.domain.event.CreatedEnrollEvent;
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
public class EnrollCreatedEventProducerImpl implements EnrollCreatedEventProducer {
    StreamBridge streamBridge;
    @Override
    public void send(CreatedEnrollEvent event) {
        Message<CreatedEnrollEvent> message =
                new GenericMessage<>(event);
        log.info("Producing course created event : {}", message);
        streamBridge.send(TOPIC, message);
        log.info("Send successful");
    }
}
