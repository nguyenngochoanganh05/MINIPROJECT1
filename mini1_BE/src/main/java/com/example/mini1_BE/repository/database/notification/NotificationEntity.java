package com.example.mini1_BE.repository.database.notification;
import com.example.mini1_BE.common.audit.BaseEntity;
import com.example.mini1_BE.enums.NotificationType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "notification")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationEntity extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sender_id")
    private Long senderId;

    @Column(name = "receiver_id")
    private Long receiverId;

    @Column(name = "title", length = 255)
    private String title;//tiêu đề

    @Column(columnDefinition = "TEXT", name = "content")
    private String content;

    @Column(name = "type", length = 100)
    @Enumerated(EnumType.STRING)
    private NotificationType type;

    // Trạng thái đã đọc/chưa đọc
    @Column(name = "is_read")
    @Builder.Default
    private Boolean isRead = false;

//    // Đường dẫn khi click vào notification
//    private String actionUrl;

    // Id đối tượng liên quan (courseId)
    @Column(name = "reference_id")
    private Long referenceId;

    // Kiểu đối tượng liên quan
    @Column(name = "reference_type", length = 255)
    private String referenceType;
}
