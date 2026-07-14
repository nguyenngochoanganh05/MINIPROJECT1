package com.example.mini1_BE.controller.api.notification.models;

import com.example.mini1_BE.dto.notification.Notification;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface NotificationModelMapper {
    NotificationResponse toModel (Notification notification);
    List<NotificationResponse> toModels (List<Notification> list );
}
