package com.example.mini1_BE.repository.mqtt.topic;

public class MqttTopic
{
    private static final String USER_PREFIX = "notification/user/";

    private MqttTopic() {}

    public static String userTopic(Long userId) {
        return USER_PREFIX + userId;
    }
}
