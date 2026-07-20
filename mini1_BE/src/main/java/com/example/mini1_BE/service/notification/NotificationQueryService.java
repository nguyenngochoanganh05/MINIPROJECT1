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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class NotificationQueryService {
    NotificationRepository notificationRepository;
    NotificationMapper notificationMapper;
    UserRepository userRepository;
    @Transactional
    public Page<Notification> getByReceiverId(Long id, Pageable pageable) {
        Page<NotificationEntity> page = notificationRepository.findAllByReceiverId(id,pageable);
        if (page.isEmpty()) return page.map( n-> null);
        List<Long> senderIds = page.getContent().stream()
                .map(NotificationEntity::getSenderId)
                .distinct()
                .toList();

        // 2. Lấy tên người gửi
        Map<Long, String> senderNames = userRepository.findAllById(senderIds)
                .stream()
                .collect(Collectors.toMap(UserEntity::getId, UserEntity::getUsername));

        // 3. Map kết quả
        return page.map(n -> notificationMapper.toDto(
                n,
                senderNames.getOrDefault(n.getSenderId(), "Unknown")
        ));
    }
}
