package com.example.kafka.producer.enroll;

import com.hoanganh.protobuf.eduplatform.domain.event.CreatedEnrollEvent;

public interface EnrollCreatedEventProducer {
    String TOPIC = "enrollCreatedProducer-out-0";
    void send(CreatedEnrollEvent event);
}
