package com.example.mini1_BE.repository.database.organization.course;

import com.example.mini1_BE.common.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Entity
@Table(name = "organzation_course")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrganizationCourseEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "course_id",nullable = false)
    private Long courseId;

//    @Column(name = "quantity")
//    private Long quantity;

}
