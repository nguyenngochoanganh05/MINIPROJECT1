package com.example.kafka.producer.course;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
public interface CourseCreatedEventProducer {
    String TOPIC = "courseCreatedProducer-out-0";
    void send(CourseCreatedEvent event);
}
