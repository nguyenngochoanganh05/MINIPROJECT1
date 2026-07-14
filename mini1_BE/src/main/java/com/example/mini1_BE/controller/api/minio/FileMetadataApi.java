package com.example.mini1_BE.controller.api.minio;

import com.example.mini1_BE.common.ValueResponse;
import org.springframework.http.MediaType;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "File Management", description = "Hệ thống quản lý và cấu hình tệp tin với MinIO")
@RequestMapping("/api/file")
public interface FileMetadataApi {
    //Fe truyền file qua
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    ValueResponse<String> uploadMultipart (@RequestParam String fileName, @RequestPart MultipartFile file);

    @PostMapping(value = "/upload-avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    ValueResponse<String> uploadMultipartAvatar (@RequestParam String fileName, @RequestPart MultipartFile file);

    @PostMapping(value = "/upload/{bucket}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    ValueResponse<String> uploadMultipart (@RequestParam String fileName, @RequestPart MultipartFile file,@PathVariable String bucket);

    //Tính năng Xuất báo cáo - BE gọi
//    @PostMapping("/upload/bytes")
//    ValueResponse<String> uploadFile (@RequestParam String fileName, @RequestBody byte[] file);
//
//    @PostMapping("/upload/{bucket}/bytes")
//    ValueResponse<String> uploadFile (@RequestParam String fileName, @RequestBody byte[] file,@PathVariable String bucket);
//
//    @PostMapping("/upload/{bucket}/stream")
//    ValueResponse<String> uploadFile (@RequestParam String fileName, @RequestBody InputStream file,@PathVariable String bucket);
//
//    @PostMapping("/upload/{bucket}/bytes-with-type")
//    ValueResponse<String> uploadFile (@RequestParam String fileName, @RequestBody byte[] file, @PathVariable String bucket, @RequestParam MediaType contentType);
//
//    //BE gọi, tính năng đăng nhập của GOOGLE -> sourceUrl: ảnh đại diện do gg gửi
//    @PostMapping("/upload/url")
//    ValueResponse<String> uploadFile (@RequestParam String sourceUrl, @RequestParam String fileName) throws Exception;
//
//    @PostMapping("/upload/{bucket}/url")
//    ValueResponse<String> uploadFile (@RequestParam String sourceUrl,@RequestParam String fileName, @PathVariable String bucket) throws Exception;

    //Hiển thị dữ liệu - BE gọi
    @GetMapping("/url/public")
    ValueResponse<String> getPublicFileUrl(@RequestParam (name = "name") String fileName);

    @GetMapping("/url/private")
    ValueResponse<String> getPrivateFileUrl(@RequestParam (name = "name") String fileName);

//    @GetMapping("/url-with-type")
//    ValueResponse<String> getFileURLWithContentType (@RequestParam String fileName, @RequestParam String bucket, @RequestParam MediaType contentType);

//    @GetMapping("/url-default")
//    ValueResponse<String> getFileURLOrDefault(@RequestParam String fileName, @RequestParam String bucket);

//    @GetMapping("/url-default-with-type")
//    ValueResponse<String> getFileURLOrDefault(@RequestParam String fileName, @RequestParam String bucket, @RequestParam MediaType contentType);
//
//    @GetMapping("/path")
//    ValueResponse<String> getFileURL(@RequestParam String filePath);
//
//    @GetMapping("/path-with-type")
//    ValueResponse<String> getFileURLWithContentType (@RequestParam String filePath,@RequestParam MediaType contentType);

}
