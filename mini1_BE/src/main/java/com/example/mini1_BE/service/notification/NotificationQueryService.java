package com.example.mini1_BE.service.notification;

import com.example.mini1_BE.dto.notification.Notification;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationMapper;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class NotificationQueryService {
    NotificationRepository notificationRepository;
    NotificationMapper notificationMapper;
    @Transactional
    public Page<Notification> getById(Long id, Pageable pageable) {
        Page<NotificationEntity> page = notificationRepository.findAllByReceiverId(id,pageable);
        if (page.isEmpty()) return page.map( n-> null);
        return page.map(notificationMapper::toDto);
    }
}
