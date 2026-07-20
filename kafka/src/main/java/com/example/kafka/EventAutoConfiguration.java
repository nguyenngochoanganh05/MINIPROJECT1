package com.example.kafka;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Configuration
@PropertySource("classpath:topic.properties")

@PropertySource("classpath:events/producer/course/course-created-producer.properties")
@PropertySource("classpath:events/producer/course/course-approved-producer.properties")
@PropertySource("classpath:events/producer/course/course-rejected-producer.properties")

@PropertySource("classpath:events/producer/enroll/enroll-created-producer.properties")
@PropertySource("classpath:events/producer/enroll/enroll-approved-producer.properties")
//@PropertySource("classpath:events/consumer/course-created-consumer.properties")
//@PropertySource("classpath:events/consumer/course-approved-consumer.properties")
//@PropertySource("classpath:events/consumer/course-rejected-consumer.properties")
public class EventAutoConfiguration {
}
