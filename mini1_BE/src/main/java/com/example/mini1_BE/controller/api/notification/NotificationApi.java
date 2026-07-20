package com.example.mini1_BE.controller.api.notification;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.notification.models.NotificationResponse;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api/notifications")
public interface NotificationApi {

    @GetMapping("/{id}")
    Paging<NotificationResponse> getByReceiverId(
            @PathVariable("id") Long id,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size
    );

    @PatchMapping("/{id}/read")
    ValueResponse<NotificationResponse> getDetail(@PathVariable Long id);
}