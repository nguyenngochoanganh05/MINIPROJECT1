package com.example.mini1_BE.controller.api.user.models;

import jakarta.validation.constraints.Email;

import lombok.Data;

@Data
public class UserUpdateRequest {
    private String username;
    private String fullname;
    private String phoneNumber;
    @Email(message = "Invalid email format")
    private String email;
//    private String avatar;
}

