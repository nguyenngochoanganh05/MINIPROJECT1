package com.example.mini1_BE.repository.database.notification;

import com.example.mini1_BE.dto.notification.Notification;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface NotificationMapper {
    Notification toDto(NotificationEntity notificationEntity);
}
