package com.example.mini1_BE.service.notification;

import com.example.mini1_BE.dto.notification.Notification;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class NotificationUseCaseService {
    NotificationQueryService notificationQueryService;
    NotificationCommandService notificationCommandService;
    @Transactional
    public Page<Notification> getByReceiverId(Long id, Pageable pageable) {
        return notificationQueryService.getByReceiverId(id,pageable);
    }

    @Transactional
    public Notification getDetail(Long id) {

        return notificationCommandService.getDetail(id);
    }
}
