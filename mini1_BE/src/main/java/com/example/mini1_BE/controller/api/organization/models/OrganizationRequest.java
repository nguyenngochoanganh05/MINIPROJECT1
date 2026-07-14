package com.example.mini1_BE.controller.api.organization.models;

import jakarta.validation.constraints.Email;

public record OrganizationRequest (
    String name,
    String address,
    String phoneNumber,
    @Email(message = "Email sai định dạng")
    String email
){
}
