package com.example.mini1_BE.repository.database.course;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository

public interface CourseRepository extends JpaRepository<CourseEntity,Long>,
        JpaSpecificationExecutor<CourseEntity> {
//    @Query ("""
//    SELECT c FROM CourseEntity c
//    WHERE (:search IS NULL OR c.title LIKE %:search%)
//    """)
//    Page<CourseEntity> findAll(String search,
//                               Pageable pageable);


//    @Query ("""
//    SELECT c FROM CourseEntity c
//    WHERE (:search IS NULL OR c.title LIKE %:search%)
//        AND c.teacherId= :teacherId
//    """)
    Page<CourseEntity> findByTeacherId(Long teacherId, Specification<CourseEntity> spec, Pageable pageable);

//    @Query ("""
//    SELECT c FROM CourseEntity c
//    WHERE (:search IS NULL OR c.title LIKE %:search%)
//        AND c.status = 'PUBLISHED'
//    """)
    Page<CourseEntity> findAllByStatus(Specification<CourseEntity> spec, Pageable pageable);
}
