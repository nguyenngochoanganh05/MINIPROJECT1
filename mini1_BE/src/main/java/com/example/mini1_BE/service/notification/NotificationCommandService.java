package com.example.mini1_BE.service.notification;

import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class NotificationCommandService {
    NotificationRepository notificationRepository;

    @Transactional
    public void markAsRead(Long id) {
        NotificationEntity entity = notificationRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Không tìm thấy thông báo"));
        entity.setIsRead(true);
        notificationRepository.save(entity);
    }
}
