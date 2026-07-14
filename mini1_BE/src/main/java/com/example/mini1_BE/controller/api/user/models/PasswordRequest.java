package com.example.mini1_BE.controller.api.user.models;

import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PasswordRequest {
    String oldPassword;
    String newPassword;
}
