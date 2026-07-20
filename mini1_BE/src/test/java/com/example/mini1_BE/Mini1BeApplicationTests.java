package com.example.mini1_BE;

import com.example.mini1_BE.configuration.JacksonConfig;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

@SpringBootTest
@Import(JacksonConfig.class)
class Mini1BeApplicationTests {

	@Test
	void contextLoads() {
	}

}
