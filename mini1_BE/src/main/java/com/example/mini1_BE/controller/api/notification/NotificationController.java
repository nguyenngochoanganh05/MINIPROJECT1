package com.example.mini1_BE.controller.api.notification;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.notification.models.NotificationModelMapper;
import com.example.mini1_BE.controller.api.notification.models.NotificationResponse;
import com.example.mini1_BE.dto.notification.Notification;
import com.example.mini1_BE.service.notification.NotificationUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class NotificationController implements NotificationApi {
    NotificationUseCaseService notificationUseCaseService;
    NotificationModelMapper notificationModelMapper;
    @Override
    public Paging<NotificationResponse> getByReceiverId(Long id, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size, Sort.by("createdAt").descending());
        Page<Notification> notificationPage = notificationUseCaseService.getByReceiverId(id, pageable);
        List<NotificationResponse> list = notificationModelMapper.toModels(notificationPage.getContent());
        return Paging.fromSpringPage(notificationPage.map(notificationModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<NotificationResponse> getDetail(Long id) {
        Notification notification = notificationUseCaseService.getDetail(id);
        return ValueResponse.of(notificationModelMapper.toModel(notification));
    }
}
