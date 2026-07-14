package com.example.mini1_BE.repository.database.user.course;

import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.user.UserEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserCourseRepository extends JpaRepository<UserCourseEntity,Long> {
    //danh sách khóa học of sv
    @Query("""
    SELECT c FROM CourseEntity c
    JOIN UserCourseEntity uc ON uc.courseId = c.id
    WHERE uc.userId = :userId
""")
    Page<CourseEntity> findByUserId (Long userId, Pageable pageable);
    //danh sách sv of khóa học
    @Query("""
        SELECT u FROM UserEntity u
        JOIN UserCourseEntity uc ON uc.userId = u.id
        WHERE uc.courseId = :courseId
    """)
    Page<UserEntity> findByCourseId(Long courseId, Pageable pageable);

    boolean existsByUserIdAndCourseId(Long userId, Long courseId);
    @Query("""
            SELECT uc FROM UserCourseEntity uc
                  JOIN CourseEntity c ON uc.courseId = c.id
                  WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%'))
    """)
    Page<UserCourseEntity> findAll(String search, Pageable pageable);
    Optional<UserCourseEntity> findByUserIdAndCourseId(Long userId, Long courseId);

}
