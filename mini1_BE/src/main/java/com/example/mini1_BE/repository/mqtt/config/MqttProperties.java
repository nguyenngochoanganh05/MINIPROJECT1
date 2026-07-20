package com.example.mini1_BE.repository.mqtt.config;

import lombok.*;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "mqtt")
public class MqttProperties {
    private Broker broker = new Broker();
    private Client client = new Client();
    private String username;
    private String password;

    @Getter
    @Setter
    public static class Broker {
        private String url;
    }

    @Getter
    @Setter
    public static class Client {
        private String id;
    }
}
