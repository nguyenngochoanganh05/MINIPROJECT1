package com.example.mini1_BE.repository.minio;

import okio.FileMetadata;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface FileMetadataMapper {
    @Mapping(target = "id", ignore = true) // Bỏ qua trường Id vì database tự tăng
    @Mapping(target = "fileName", source = "fileName")
    @Mapping(target = "objectName", source = "objectName")
    @Mapping(target = "bucketName", source = "bucket")
    @Mapping(target = "contentType", source = "contentType")
    @Mapping(target = "fileSize", source = "size")
    FileMetadataEntity toEntity(String fileName, String objectName, String bucket, String contentType, Long size);

    FileMetadata toDto (FileMetadataEntity fileMetadataEntity);
}
