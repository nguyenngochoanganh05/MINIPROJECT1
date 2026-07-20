package com.example.kafka.producer.enroll;

import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;

public interface EnrollApprovedEventProducer {
    String TOPIC = "enrollApprovedProducer-out-0";
    void send(EnrollApprovedEvent event);
}
