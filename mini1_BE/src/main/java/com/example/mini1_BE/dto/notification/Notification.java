package com.example.mini1_BE.dto.notification;

import com.example.mini1_BE.enums.NotificationType;

public record Notification(
        Long id,
        String senderName,
        Long receiverId,
        String title,
        String content,
        NotificationType type,
        Boolean isRead ,
        Long referenceId,
        String referenceType
) {
}
