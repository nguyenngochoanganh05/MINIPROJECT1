package com.example.mini1_BE.service.notification;

import com.example.mini1_BE.dto.notification.Notification;
import com.example.mini1_BE.repository.database.notification.NotificationEntity;
import com.example.mini1_BE.repository.database.notification.NotificationMapper;
import com.example.mini1_BE.repository.database.notification.NotificationRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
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
    NotificationMapper notificationMapper;
    UserRepository userRepository;
    @Transactional
    public Notification getDetail(Long id) {
        NotificationEntity entity = notificationRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Không tìm thấy thông báo"));
        if (!entity.getIsRead()) {
            entity.setIsRead(true);
            notificationRepository.save(entity);
        }
        UserEntity userEntity = userRepository.findById(entity.getSenderId())
                .orElseThrow(()-> new RuntimeException("Không tìm thấy người dùng"));
        return notificationMapper.toDto(entity, userEntity.getUsername());
    }
}
