package com.example.kafka.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProtobufConverterConfig {

    @Bean
    public ProtobufMessageConverter protobufMessageConverter() {
        return new ProtobufMessageConverter();
    }
}
