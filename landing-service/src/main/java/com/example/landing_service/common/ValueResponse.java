package com.example.landing_service.common;

import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class ValueResponse<T> {

    T data;
    String message;
    String status;

    public static <T> ValueResponse<T> of(T data) {
        return ValueResponse.<T>builder()
                .data(data)
                .message("Thao tác thành công") // Custom message mặc định tùy ý bạn
                .status("200 OK")              // Trạng thái mặc định khi thành công
                .build();
    }
    public static <T> ValueResponse<T> ofFail (String message, String status) {
        return ValueResponse.<T>builder()
                .data(null)
                .message(message) // Custom message mặc định tùy ý bạn
                .status(status)              // Trạng thái mặc định khi thành công
                .build();
    }

}
