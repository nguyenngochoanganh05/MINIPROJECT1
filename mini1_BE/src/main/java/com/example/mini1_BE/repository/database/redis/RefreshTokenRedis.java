package com.example.mini1_BE.repository.database.redis;

import org.springframework.data.annotation.Id;
import lombok.*;
import org.springframework.data.annotation.PersistenceCreator;
import org.springframework.data.redis.core.RedisHash;
import org.springframework.data.redis.core.TimeToLive;

import java.util.concurrent.TimeUnit;

@RedisHash("RefreshToken")
@Builder
public record RefreshTokenRedis (
        @Id String username,
        String token,
        @TimeToLive Long expiration
){
    @PersistenceCreator
    public RefreshTokenRedis {
    }
}
