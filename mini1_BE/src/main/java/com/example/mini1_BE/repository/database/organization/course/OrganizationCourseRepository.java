package com.example.mini1_BE.repository.database.organization.course;

import com.example.mini1_BE.repository.database.course.CourseEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrganizationCourseRepository extends JpaRepository<OrganizationCourseEntity, Long>,
        JpaSpecificationExecutor<CourseEntity> {
//    @Query("""
//    SELECT c FROM CourseEntity c
//    JOIN OrganizationCourseEntity oc ON oc.courseId = c.id
//    WHERE oc.organizationId = :id
//    AND (:search IS NULL OR :search = '' OR c.title LIKE %:search%)
//""")
//    Page<CourseEntity> getOrgCourse(Long id, String search, Pageable pageable);

    Optional<OrganizationCourseEntity> findByCourseId (Long courseId);

    List<OrganizationCourseEntity> findByCourseIdIn(List<Long> courseIds);
}
