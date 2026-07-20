package com.example.kafka.producer.enroll.impl;

import com.example.kafka.producer.enroll.EnrollApprovedEventProducer;
import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;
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
public class EnrollApprovedEventProducerImpl implements EnrollApprovedEventProducer {
    StreamBridge streamBridge;
    @Override
    public void send(EnrollApprovedEvent event) {
        Message<EnrollApprovedEvent> message=
                new GenericMessage<>(event);
        log.info("Producing course created event : {}", message);
        streamBridge.send(TOPIC, message);
        log.info("Send successful");
    }
}
