package com.example.mini1_BE.repository.minio;

import com.example.mini1_BE.common.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "file_metadata")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class FileMetadataEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "file_name", nullable = false)
    private String fileName;       // Tên file gốc

    @Column(name = "object_name", nullable = false, unique = true)
    private String objectName;     // Tên file duy nhất lưu trên MinIO (VD: timestamp_avatar.png)

    @Column(name = "bucket_name", nullable = false)
    private String bucketName;

    @Column(name = "content_type")
    private String contentType;    // Loại file (image/jpeg, application/pdf...)

    @Column(name = "file_size")
    private Long fileSize;         // Dung lượng file (bytes)

}
