package com.example.mini1_BE.controller.api.user.models;

import com.example.mini1_BE.enums.AccountStatus;

public record UserStatusRequest(
        AccountStatus status
) {
}
