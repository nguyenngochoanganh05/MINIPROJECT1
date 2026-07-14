package com.example.mini1_BE.dto.minio;


import java.time.LocalDateTime;

public record FileMetadata(
        //thông tin định danh file
        Long id,
        String fileName,
        String objectName,
        String bucketName,
        //thông tin kỹ thuật của file
        String contentType,
        Long fileSize,
        //đường dẫn trực tiếp từ MinIO (đầy đủ token, chữ kí số, không cắt chuỗi
        String fileUrl,
        String sourceUrl,
        //thông tin audit
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
