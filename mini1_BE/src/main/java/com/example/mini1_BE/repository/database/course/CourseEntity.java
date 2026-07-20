package com.example.mini1_BE.repository.database.course;

import com.example.mini1_BE.common.audit.BaseEntity;
import com.example.mini1_BE.enums.CourseStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "teacher_id", length = 100)
    private Long teacherId;

    @Column(name = "description", columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(name = "price", nullable = false, precision = 12, scale = 2)
    private Long price;

    @Column(name = "thumb_nail", length = 255)
    private String thumbnail;

    @Column(name = "intro_video", length = 255)
    private String video;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20)
    private CourseStatus status;

    @Column(name = "is_deleted")
    @Builder.Default
    private boolean isDeleted = false;

    @Column(name = "is_public")
    @Builder.Default
    private boolean isPublic = true;

}
