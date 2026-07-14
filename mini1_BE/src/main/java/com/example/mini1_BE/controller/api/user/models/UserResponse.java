package com.example.mini1_BE.controller.api.user.models;
import com.example.mini1_BE.enums.AccountStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

public record UserResponse (
     Long id,
     String username,
     String fullname,
     String phoneNumber,
     String email,
     String avatar,
     AccountStatus status,
     String roleName,
     String organizationName,
     Long organizationId
){
}