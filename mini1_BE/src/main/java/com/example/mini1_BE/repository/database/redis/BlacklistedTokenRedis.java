package com.example.mini1_BE.repository.database.redis;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.PersistenceCreator;
import org.springframework.data.redis.core.RedisHash;
import lombok.*;
import org.springframework.data.redis.core.TimeToLive;

@RedisHash("Blacklist")
@Builder

public record BlacklistedTokenRedis(
        @Id String token,
        @TimeToLive Long expiration
){
    @PersistenceCreator
    public BlacklistedTokenRedis {
    }
}
