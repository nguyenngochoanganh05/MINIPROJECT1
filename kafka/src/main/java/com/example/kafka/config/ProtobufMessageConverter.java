package com.example.kafka.config;

import com.google.protobuf.Message;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.MessageHeaders;
import org.springframework.messaging.converter.AbstractMessageConverter;
import org.springframework.util.MimeType;

import java.io.IOException;
import java.lang.reflect.Method;

@Slf4j
public class ProtobufMessageConverter extends AbstractMessageConverter {
    public ProtobufMessageConverter() {
        super(new MimeType("application", "x-protobuf"));
    }
    @Override
    protected boolean supports(Class<?> clazz) {
        return Message.class.isAssignableFrom(clazz);
    }
    @Override
    protected Object convertToInternal(Object payload, MessageHeaders headers, Object conversionHint) {
        if (payload instanceof Message message) {
            return message.toByteArray();
        }
        return null;
    }
    @Override
    protected Object convertFromInternal(org.springframework.messaging.Message<?> message, Class<?> targetClass, Object conversionHint) {
        try {
            byte[] payload = (byte[]) message.getPayload();
            Method parseFrom = targetClass.getMethod("parseFrom", byte[].class);
            return parseFrom.invoke(null, (Object) payload);
        } catch (Exception e) {
            log.error("Failed to parse protobuf", e);
            throw new IllegalStateException("Cannot parse protobuf message", e);
        }
    }
}