package com.example.mini1_BE.repository.database.redis;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BlacklistedTokenRedisRepository extends CrudRepository<BlacklistedTokenRedis,String> {
}
