package com.example.mini1_BE.repository.database.user.course;

import com.example.mini1_BE.common.audit.BaseEntity;
import com.example.mini1_BE.enums.CourseRegisterStatus;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_course")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserCourseEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "course_id",nullable = false)
    private Long courseId;

    @Column(name = "status", length = 20)
    private CourseRegisterStatus status;

    @Column(name = "registration_date", nullable = false)
    private LocalDateTime registationDate;

}
