package com.example.mini1_BE.repository.database.notification;

import com.example.mini1_BE.repository.database.course.CourseEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface NotificationRepository extends JpaRepository<NotificationEntity,Long> {
    @Query("""
    SELECT n FROM NotificationEntity n
    WHERE n.receiverId= :id
    """)
    Page<NotificationEntity> findAllByReceiverId(Long id,
                               Pageable pageable);
}
