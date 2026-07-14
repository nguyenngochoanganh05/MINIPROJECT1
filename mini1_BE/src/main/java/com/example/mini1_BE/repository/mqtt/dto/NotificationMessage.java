package com.example.mini1_BE.repository.mqtt.dto;

import lombok.*;

@Builder

public record NotificationMessage(
    Long sendId,
    Long receiverId,
    String title,
    String content,
    String type,
    Long referenceId
){
}
