package com.example.mini1_BE.service.minio;

import com.example.mini1_BE.repository.minio.FileMetadataRepository;
import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.minio.http.Method;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class FileMetadataQueryService {
    MinioClient minioClient;
    FileMetadataRepository fileMetadataRepository;
    static String BUCKET_COURSE = "my-bucket1";
    static String BUCKET_USER = "my-bucket";
    public boolean hasPermission(String fileName, String bucket, String currentUserId) {
        // 1. Nếu là bucket khóa học: Public, ai cũng có quyền
        if (BUCKET_COURSE.equals(bucket)) {
            return true;
        }

        // 2. Nếu là bucket người dùng: Kiểm tra quyền sở hữu
        if (BUCKET_USER.equals(bucket)) {
            // Kiểm tra fileName có bắt đầu bằng {userId}_ không
            // Giả sử fileName bạn lưu trong DB hoặc MinIO được đặt theo format: {userId}_{originalName}
            return currentUserId != null && fileName.startsWith(currentUserId + "_");
        }

        return false;
    }
    public String getFileUrl(String fileName, String bucket) {
        try {
            return minioClient.getPresignedObjectUrl(GetPresignedObjectUrlArgs.builder()
                    .method(Method.GET)
                    .bucket(bucket)
                    .object(fileName)
                    .expiry(2, TimeUnit.HOURS)
                    .build());
        } catch (Exception e) {
            throw new RuntimeException("Lỗi sinh đường dẫn ký số Presigned URL: " + e.getMessage(), e);
        }
    }

    public String getFileURLWithContentType(String fileName, String bucket, MediaType contentType) {
        try {
            return minioClient.getPresignedObjectUrl(GetPresignedObjectUrlArgs.builder()
                    .method(Method.GET)
                    .bucket(bucket)
                    .object(fileName)
                    .expiry(2, TimeUnit.HOURS)
                    .extraQueryParams(Map.of("response-content-type", contentType.toString()))
                    .build());
        } catch (Exception e) {
            throw new RuntimeException("Lỗi sinh đường dẫn ép kiểu ContentType: " + e.getMessage(), e);
        }
    }

    public String getFileURLOrDefault(String fileName, String bucket) {
        try {
            // Thử lấy link file yêu cầu bình thường
            return getFileUrl(fileName, bucket);
        } catch (Exception e) {
            // Nếu lỗi (file trống/không tìm thấy), tự động trả về link của ảnh mặc định cấu hình trên MinIO
            return getFileUrl("default-avatar.png", bucket);
        }
    }

    public String getFileURLOrDefault(String fileName, String bucket, MediaType contentType){
        try {
            return getFileURLWithContentType(fileName, bucket, contentType);
        } catch (Exception e) {
            return getFileURLWithContentType("default-avatar.png", bucket, contentType);
        }
    }

    public String getFileUrl(String filePath) {
        try {
            // Tách chuỗi path dựa trên ký tự "/" đầu tiên để phân rã [0]=tên bucket, [1]=tên đối tượng
            String[] parts = filePath.split("/", 2);
            if (parts.length < 2) {
                throw new IllegalArgumentException("Đường dẫn tệp tin không hợp lệ, định dạng chuẩn: 'bucket/fileName'");
            }
            return getFileUrl(parts[1], parts[0]);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi sinh đường dẫn từ chuỗi filePath: " + e.getMessage(), e);
        }
    }

    public String getFileURLWithContentType(String filePath, MediaType contentType) {
        try {
            String[] parts = filePath.split("/", 2);
            if (parts.length < 2) {
                throw new IllegalArgumentException("Đường dẫn tệp tin không hợp lệ, định dạng chuẩn: 'bucket/fileName'");
            }
            return getFileURLWithContentType(parts[1], parts[0], contentType);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi sinh đường dẫn ép kiểu ContentType từ chuỗi filePath: " + e.getMessage(), e);
        }
    }
}
