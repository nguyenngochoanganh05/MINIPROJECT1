package com.example.mini1_BE.service.minio;

import com.example.mini1_BE.dto.minio.FileMetadata;
import com.example.mini1_BE.repository.minio.FileMetadataMapper;
import com.example.mini1_BE.repository.minio.FileMetadataRepository;
import io.minio.BucketExistsArgs;
import io.minio.MakeBucketArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.net.URL;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class FileMetadataCommandService {
    FileMetadataRepository fileMetadataRepository;
    MinioClient minioClient;
    FileMetadataMapper fileMetadataMapper;
    String defaultBucket = "my-bucket1";
    static String BUCKET_COURSE = "my-bucket1";
    static String BUCKET_USER = "my-bucket";
    private void ensureBucketExists(String bucket) {
        try {
            boolean exists = minioClient.bucketExists(BucketExistsArgs.builder().bucket(bucket).build());
            if (!exists) {
                minioClient.makeBucket(MakeBucketArgs.builder().bucket(bucket).build());
            }
        } catch (Exception e) {
            throw new RuntimeException("Lỗi kiểm tra hoặc tạo bucket trên MinIO: " + e.getMessage(), e);
        }
    }

    public String uploadMultipart(String fileName, MultipartFile file) {
        String bucketName = defaultBucket;
        return uploadMultipart(fileName, file, bucketName);
    }

    public String uploadMultipartAvatar(String fileName, MultipartFile file) {
        String bucketName = BUCKET_USER;
        return uploadMultipart(fileName, file, bucketName);
    }
    public String uploadMultipart(String fileName, MultipartFile file, String bucket) {
        ensureBucketExists(bucket);
        String objectName = System.currentTimeMillis() + "_" + fileName;

        try {
            // Đẩy file lên vật lý MinIO
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(bucket)
                    .object(objectName)
                    .stream(file.getInputStream(), file.getSize(), -1)
                    .contentType(file.getContentType())
                    .build());

            // Lưu thông tin vào database PostgreSQL
            fileMetadataRepository.save(fileMetadataMapper.toEntity(fileName, objectName, bucket, file.getContentType(), file.getSize()));

            return objectName;
        } catch (Exception e) {
            // Bọc lại thành RuntimeException để Spring Boot tự động rollback database và báo lỗi về Controller
            throw new RuntimeException("Lỗi xảy ra trong quá trình upload tệp tin: " + e.getMessage(), e);
        }
    }

    public String uploadFile(String fileName, byte[] file) {
        return uploadFile(fileName,file, defaultBucket);
    }

    public String uploadFile(String fileName, byte[] file, String bucket) {
        return uploadFile(fileName,file,bucket,MediaType.APPLICATION_OCTET_STREAM);
    }

    public String uploadFile(String fileName, InputStream file, String bucket){
        ensureBucketExists(bucket);
        String objectName = System.currentTimeMillis() + "_" + fileName;
        String contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

        try {
            // Vì InputStream thô chưa rõ kích thước tệp tin, ta cấu hình partSize cố định là 10MB (10485760L)
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(bucket)
                    .object(objectName)
                    .stream(file, -1, 10485760L)
                    .contentType(contentType)
                    .build());

            fileMetadataRepository.save(fileMetadataMapper.toEntity(fileName, objectName, bucket, contentType, -1L));
            return objectName;
        } catch (Exception e) {
            throw new RuntimeException("Lỗi xảy ra trong quá trình upload luồng tệp tin InputStream: " + e.getMessage(), e);
        }
    }
    public String uploadFile(String fileName, byte[] fileData, String bucket, MediaType contentType)  {
        ensureBucketExists(bucket);
        String objectName = System.currentTimeMillis() + "_" + fileName;
        ByteArrayInputStream stream = new ByteArrayInputStream(fileData);

        try {
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(bucket)
                    .object(objectName)
                    .stream(stream, fileData.length, -1)
                    .contentType(contentType.toString())
                    .build());

            fileMetadataRepository.save(fileMetadataMapper.toEntity(fileName, objectName, bucket, contentType.toString(), (long) fileData.length));
            return objectName;
        } catch (Exception e) {
            throw new RuntimeException("Lỗi xảy ra trong quá trình upload tệp tin byte[]: " + e.getMessage(), e);
        }
    }

    public String uploadFile(String sourceUrl, String fileName){
        return uploadFile(sourceUrl,fileName,defaultBucket);
    }

    public String uploadFile(String sourceUrl, String fileName, String bucket){
        ensureBucketExists(bucket);
        String objectName = System.currentTimeMillis() + "_" + fileName;
        String contentType = MediaType.IMAGE_JPEG_VALUE; // Định dạng mặc định cho ảnh avatar từ URL mạng

        try {
            URL url = new URL(sourceUrl);
            try (InputStream inputStream = url.openStream()) {
                minioClient.putObject(PutObjectArgs.builder()
                        .bucket(bucket)
                        .object(objectName)
                        .stream(inputStream, -1, 10485760L)
                        .contentType(contentType)
                        .build());
            }

            fileMetadataRepository.save(fileMetadataMapper.toEntity(fileName, objectName, bucket, contentType, -1L));
            return objectName;
        } catch (Exception e) {
            throw new RuntimeException("Lỗi xảy ra trong quá trình tải và upload tệp tin từ URL mạng: " + e.getMessage(), e);
        }
    }

}
