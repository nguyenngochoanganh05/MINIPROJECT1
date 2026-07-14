package com.example.mini1_BE.controller.api.minio;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.service.minio.FileMetadataUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class FileMetadataController implements FileMetadataApi {
    static List<String> ALLOWED_CONTENT_TYPES = Arrays.asList("image/jpeg", "image/png", "image/gif","video/mp4", "video/mpeg", "video/quicktime", "video/x-msvideo");
    FileMetadataUseCaseService fileMetadataUseCaseService;
    @Override
    public ValueResponse<String> uploadMultipart (String fileName, MultipartFile file){
        if (file.getSize() > 10 * 1024 * 1024) { // 5MB
            throw new RuntimeException("File quá lớn!");
        }
        if (file.getContentType() == null || !ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new RuntimeException("Định dạng file không được hỗ trợ. Chỉ chấp nhận: " + ALLOWED_CONTENT_TYPES);
        }
        try {
            String fileUrl = fileMetadataUseCaseService.uploadMultipart(fileName, file);
            return ValueResponse.of(fileUrl);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi tải tệp tin Multipart hệ thống: " + e.getMessage());
        }
    }

    @Override
    public ValueResponse<String> uploadMultipart (String fileName, MultipartFile file, String bucket){
        if (file.getSize() > 5 * 1024 * 1024) { // 5MB
            throw new RuntimeException("File quá lớn!");
        }
        if (file.getContentType() == null || !ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new RuntimeException("Định dạng file không được hỗ trợ. Chỉ chấp nhận: " + ALLOWED_CONTENT_TYPES);
        }
        try {
            String fileUrl = fileMetadataUseCaseService.uploadMultipart(fileName, file, bucket);
            return ValueResponse.of(fileUrl);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi tải tệp tin Multipart lên bucket " + bucket + ": " + e.getMessage());
        }
    }

    @Override
    public ValueResponse<String> uploadMultipartAvatar(String fileName, MultipartFile file) {
        if (file.getSize() > 10 * 1024 * 1024) { // 5MB
            throw new RuntimeException("File quá lớn!");
        }
        if (file.getContentType() == null || !ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new RuntimeException("Định dạng file không được hỗ trợ. Chỉ chấp nhận: " + ALLOWED_CONTENT_TYPES);
        }
        try {
            String fileUrl = fileMetadataUseCaseService.uploadMultipartAvatar(fileName, file);
            return ValueResponse.of(fileUrl);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi tải tệp tin Multipart hệ thống: " + e.getMessage());
        }
    }

    //    @Override
//    public ValueResponse<String> uploadFile ( String fileName,  byte[] file){
//        try {
//            String fileUrl = fileMetadataUseCaseService.uploadFile(fileName, file);
//            return ValueResponse.of(fileUrl);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi tải tệp tin dạng mảng byte hệ thống: " + e.getMessage());
//        }
//    }
//
//
//    @Override
//    public ValueResponse<String> uploadFile ( String fileName,  byte[] file, String bucket){
//        try {
//            String fileUrl = fileMetadataUseCaseService.uploadFile(fileName, file, bucket);
//            return ValueResponse.of(fileUrl);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi tải tệp tin dạng mảng byte hệ thống lên bucket: " + e.getMessage());
//        }    }
//
//
//    @Override
//    public ValueResponse<String> uploadFile ( String fileName,  InputStream file,  String bucket){
//        try {
//            String fileUrl = fileMetadataUseCaseService.uploadFile(fileName, file , bucket);
//            return ValueResponse.of(fileUrl);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi tải tệp tin dạng luồng InputStream lên bucket: " + e.getMessage());
//        }
//    }
//
//    @Override
//    public ValueResponse<String> uploadFile ( String fileName,  byte[] file,  String bucket,  MediaType contentType){
//        try {
//            String fileUrl = fileMetadataUseCaseService.uploadFile(fileName, file, bucket,contentType);
//            return ValueResponse.of(fileUrl);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi tải tệp tin kèm định dạng ContentType: " + e.getMessage());
//        }    }
//
//    @Override
//    public ValueResponse<String> uploadFile ( String sourceUrl,  String fileName) throws Exception{
//        String fileUrl = fileMetadataUseCaseService.uploadFile(sourceUrl, fileName);
//        return ValueResponse.of(fileUrl);
//    }
//
//    @Override
//    public ValueResponse<String> uploadFile (String sourceUrl, String fileName, String bucket) throws Exception{
//        String fileUrl = fileMetadataUseCaseService.uploadFile(sourceUrl, fileName, bucket);
//        return ValueResponse.of(fileUrl);
//    }
//
    @Override
    public ValueResponse<String> getPublicFileUrl(String fileName){
        try {
            String url = fileMetadataUseCaseService.getPublicFileUrl(fileName);
            return ValueResponse.of(url);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi lấy đường dẫn ký số: " + e.getMessage());
        }
    }

    @Override
    public ValueResponse<String> getPrivateFileUrl(String fileName) {
        try {
            String url = fileMetadataUseCaseService.getPrivateFileUrl(fileName);
            return ValueResponse.of(url);
        } catch (Exception e) {
            throw new RuntimeException("Lỗi lấy đường dẫn ký số: " + e.getMessage());
        }
    }
    //
//    @Override
//    public ValueResponse<String> getFileURLWithContentType (String fileName, String bucket, MediaType contentType){
//        try {
//            String url = fileMetadataUseCaseService.getFileURLWithContentType(fileName, bucket,contentType);
//            return ValueResponse.of(url);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi lấy đường dẫn kiểu hiển thị: " + e.getMessage());
//        }    }
//
//    @Override
//    public ValueResponse<String> getFileURLOrDefault(String fileName, String bucket){
//        try {
//            String url = fileMetadataUseCaseService.getFileURLOrDefault(fileName, bucket);
//            return ValueResponse.of(url);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi lấy đường dẫn mặc định: " + e.getMessage());
//        }    }

//    @Override
//    public ValueResponse<String> getFileURLOrDefault(String fileName, String bucket, MediaType contentType){
//        try {
//            String url = fileMetadataUseCaseService.getFileURLOrDefault(fileName, bucket,contentType);
//            return ValueResponse.of(url);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi lấy đường dẫn mặc định kiểu hiển thị: " + e.getMessage());
//        }     }
//
//    @Override
//    public ValueResponse<String> getFileURL(String filePath){
//        try {
//            String url = fileMetadataUseCaseService.getPublicFileUrl(filePath);
//            return ValueResponse.of(url);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi lấy đường dẫn đầy đủ: " + e.getMessage());
//        }
//    }
//
//    @Override
//    public ValueResponse<String> getFileURLWithContentType (String filePath, MediaType contentType){
//        try {
//            String url = fileMetadataUseCaseService.getFileURLWithContentType(filePath, contentType);
//            return ValueResponse.of(url);
//        } catch (Exception e) {
//            throw new RuntimeException("Lỗi lấy đường dẫn đầy đủ kèm kiểu hiển thị: " + e.getMessage());
//        }     }
}
