package com.example.mini1_BE.repository.database.course;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository

public interface CourseRepository extends JpaRepository<CourseEntity,Long> {
    @Query ("""
    SELECT c FROM CourseEntity c
    WHERE (:search IS NULL OR c.title LIKE %:search%)
    """)
    Page<CourseEntity> findAll(String search,
                               Pageable pageable);


    Page<CourseEntity> findByTeacherId(Long teacherId, Pageable pageable);

    @Query ("""
    SELECT c FROM CourseEntity c
    WHERE (:search IS NULL OR c.title LIKE %:search%)
        AND c.status = 'PUBLISHED'
    """)
    Page<CourseEntity> findAllByStatus(String search, Pageable pageable);
}
