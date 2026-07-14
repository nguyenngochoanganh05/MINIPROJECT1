package com.example.mini1_BE.controller.api.user.models;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public record UserRequest (

    @NotBlank(message = "Username is required")
    String username,
    String fullname,
    String phoneNumber,
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    String email,
    @NotBlank(message = "Password is required")
    String password,
    Long organizationId
){
}