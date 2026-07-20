package com.example.mini1_BE.repository.mqtt.publisher;

import com.hoanganh.protobuf.eduplatform.domain.event.CourseApprovedEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.CourseCreatedEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.CreatedEnrollEvent;
import com.hoanganh.protobuf.eduplatform.domain.event.EnrollApprovedEvent;
//import com.hoanganh.protobuf.eduplatform.domain.event.CourseRejectedEvent;

public interface NotificationPublisher {
    void publishToAdmin(CourseCreatedEvent event);
    void publishToTeacher(CourseApprovedEvent event);
//    void publishToTeacher(CourseRejectedEvent event);
    void publishToAdmin(CreatedEnrollEvent event);
    void publishToTeacher(EnrollApprovedEvent event);
}
