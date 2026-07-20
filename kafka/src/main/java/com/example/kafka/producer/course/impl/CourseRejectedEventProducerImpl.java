//package com.example.kafka.producer.impl;
//
//import com.hoanganh.protobuf.eduplatform.domain.event.CourseRejectedEvent;
//import com.example.kafka.producer.CourseRejectedEventProducer;
//import lombok.AccessLevel;
//import lombok.RequiredArgsConstructor;
//import lombok.experimental.FieldDefaults;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.cloud.stream.function.StreamBridge;
//import org.springframework.messaging.Message;
//import org.springframework.messaging.support.GenericMessage;
//import org.springframework.stereotype.Component;
//
//@Slf4j
//@Component
//@RequiredArgsConstructor
//@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
//public class CourseRejectedEventProducerImpl implements CourseRejectedEventProducer {
//    StreamBridge streamBridge;
//
//    @Override
//    public void send(CourseRejectedEvent courseRejectedEvent) {
//        Message<CourseRejectedEvent> message =
//                new GenericMessage<>(courseRejectedEvent);
//        log.info("Producing course rejected event : {}", message);
//        streamBridge.send(TOPIC, message);
//    }
//}
