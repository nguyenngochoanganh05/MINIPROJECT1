package com.example.mini1_BE.controller.api.notification.models;

import com.example.mini1_BE.enums.NotificationType;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

public record NotificationResponse(
        Long id,
        String senderName, //sửa thành userName
        Long receiverId,
        String title,
        String content,
        NotificationType type,
        Boolean isRead ,
        Long referenceId,
        String referenceType
) {
}
