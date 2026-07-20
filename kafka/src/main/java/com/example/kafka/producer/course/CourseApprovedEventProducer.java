package com.example.kafka.producer.course;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;

public interface CourseApprovedEventProducer {
    String TOPIC = "courseApprovedProducer-out-0";
    void send (CourseApprovedEvent courseApprovedEvent);
}
