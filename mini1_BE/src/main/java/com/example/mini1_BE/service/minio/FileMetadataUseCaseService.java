package com.example.mini1_BE.service.minio;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class FileMetadataUseCaseService {
    FileMetadataCommandService fileMetadataCommandService;
    FileMetadataQueryService fileMetadataQueryService;
    static String BUCKET_COURSE = "my-bucket1";
    static String BUCKET_USER = "my-bucket";
    public String uploadMultipart(String fileName, MultipartFile file) {
        return fileMetadataCommandService.uploadMultipart (fileName, file);
    }
    public String uploadMultipart(String fileName, MultipartFile file, String bucket) {
        return fileMetadataCommandService.uploadMultipart (fileName, file,bucket);    }

    public String uploadMultipartAvatar(String fileName, MultipartFile file) {
        return fileMetadataCommandService.uploadMultipartAvatar (fileName, file);
    }
    public String uploadFile(String fileName, byte[] file) {
        return fileMetadataCommandService.uploadFile(fileName,file);
    }

    public String uploadFile(String fileName, byte[] file, String bucket) {
        return fileMetadataCommandService.uploadFile(fileName,file,bucket);    }

    public String uploadFile(String fileName, InputStream file, String bucket) {
        return fileMetadataCommandService.uploadFile(fileName,file, bucket);
    }

    public String uploadFile(String fileName, byte[] file, String bucket, MediaType contentType) {
        return fileMetadataCommandService.uploadFile(fileName,file, bucket,contentType);
    }

    public String uploadFile(String sourceUrl, String fileName) {
        return fileMetadataCommandService.uploadFile(sourceUrl,fileName);
    }

    public String uploadFile(String sourceUrl, String fileName, String bucket) {
        return fileMetadataCommandService.uploadFile(sourceUrl,fileName, bucket);
    }

    public String getPublicFileUrl(String fileName) {
        String bucketName = BUCKET_COURSE;
        return fileMetadataQueryService.getFileUrl(fileName, bucketName);
    }

    public String getPrivateFileUrl(String fileName) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentUserId = (auth != null) ? auth.getName() : null;
        String bucketName = BUCKET_USER;

        // 2. Kiểm tra quyền (Quy tắc kinh doanh)
//        if (!fileMetadataQueryService.hasPermission(fileName, bucket, currentUserId)) {
//            throw new AccessDeniedException("Bạn không có quyền truy cập file này!");
//        }
        return fileMetadataQueryService.getFileUrl(fileName, bucketName);
    }

    public String getFileURLWithContentType(String fileName, String bucket, MediaType contentType) {
        return fileMetadataQueryService.getFileURLWithContentType(fileName,bucket,contentType);
    }

    public String getFileURLOrDefault(String fileName, String bucket) {
        return fileMetadataQueryService.getFileURLOrDefault(fileName,bucket);
    }

    public String getFileURLOrDefault(String fileName, String bucket, MediaType contentType) {
        return fileMetadataQueryService.getFileURLOrDefault(fileName,bucket,contentType);
    }

    public String getFileUrl(String filePath) {
        return fileMetadataQueryService.getFileUrl(filePath);
    }

    public String getFileURLWithContentType(String filePath, MediaType contentType) {
        return fileMetadataQueryService.getFileURLWithContentType(filePath,contentType);
    }

}
