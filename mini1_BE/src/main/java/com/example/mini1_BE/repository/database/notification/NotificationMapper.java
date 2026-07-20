package com.example.mini1_BE.repository.database.notification;

import com.example.mini1_BE.dto.notification.Notification;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface NotificationMapper {
    @Mapping(target = "senderName", source = "senderName")
    Notification toDto(NotificationEntity notificationEntity, String senderName);
}
