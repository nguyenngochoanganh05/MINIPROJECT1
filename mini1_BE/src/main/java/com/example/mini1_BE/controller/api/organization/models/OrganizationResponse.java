package com.example.mini1_BE.controller.api.organization.models;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

import java.time.LocalDateTime;

public record OrganizationResponse (
    Long id,
    String name,
    String address,
    String phoneNumber,
    String email,
    String logo,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
){
}
