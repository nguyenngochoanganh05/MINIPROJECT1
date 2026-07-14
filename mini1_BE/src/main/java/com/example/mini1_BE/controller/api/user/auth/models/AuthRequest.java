package com.example.mini1_BE.controller.api.user.auth.models;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import static io.lettuce.core.pubsub.PubSubOutput.Type.message;


public record AuthRequest (
    @NotBlank(message = "Username không được để trống")
    String username,

    @NotBlank(message = "Password không được để trống")
    String password
    ){
}
