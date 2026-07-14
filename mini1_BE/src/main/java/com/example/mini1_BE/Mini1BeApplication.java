package com.example.mini1_BE;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.redis.repository.configuration.EnableRedisRepositories;

@SpringBootApplication(scanBasePackages = {
		"com.example.mini1_BE",
		"com.example.kafka" // Thêm package của thư viện kafka vào đây
})
@EnableRedisRepositories
public class Mini1BeApplication {

	public static void main(String[] args) {
		SpringApplication.run(Mini1BeApplication.class, args);
	}

}
