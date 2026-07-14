package com.example.mini1_BE.common;

import lombok.*;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Paging<T> {
    int page;
    int size;
    long totalElements;
    long totalPages;
    String message;
    String status;
    List<T> items;


    // Hàm tiện ích để map nhanh từ đối tượng Page của Spring Data JPA
    public static <T> Paging<T> fromSpringPage(Page<T> springPage, List<T> items) {
        return Paging.<T>builder()
                .page(springPage.getNumber() + 1)
                .size(springPage.getSize())
                .totalElements(springPage.getTotalElements())
                .totalPages(springPage.getTotalPages())
                .items(items)
                .status("SUCCESS")
                .message("Operation successful")
                .build();
    }
}