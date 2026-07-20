package com.example.mini1_BE.repository.database.course;

import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import com.example.mini1_BE.enums.CourseStatus;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class CourseSpecification {
    public static Specification<CourseEntity> titleContains(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return cb.conjunction();
            return cb.like(cb.lower(root.get("title")), "%" + keyword.toLowerCase() + "%");
        };
    }

    public static Specification<CourseEntity> statusEquals(CourseStatus status) {
        return (root, query, cb) ->
                status == null ? cb.conjunction() : cb.equal(root.get("status"), status);
    }

    public static Specification<CourseEntity> teacherIdEquals(Long teacherId) {
        return (root, query, cb) ->
                teacherId == null ? cb.conjunction() : cb.equal(root.get("teacherId"), teacherId);
    }

    public static Specification<CourseEntity> isPublicEquals(Boolean isPublic) {
        return (root, query, cb) ->
                isPublic == null ? cb.conjunction() : cb.equal(root.get("isPublic"), isPublic);
    }

    public static Specification<CourseEntity> priceBetween(Long from, Long to) {
        return (root, query, cb) -> {
            Predicate p = cb.conjunction();
            if (from != null) p = cb.and(p, cb.greaterThanOrEqualTo(root.get("price"), from));
            if (to != null) p = cb.and(p, cb.lessThanOrEqualTo(root.get("price"), to));
            return p;
        };
    }

    public static Specification<CourseEntity> createdBetween(LocalDateTime from, LocalDateTime to) {
        return (root, query, cb) -> {
            Predicate p = cb.conjunction();
            if (from != null) p = cb.and(p, cb.greaterThanOrEqualTo(root.get("createdAt"), from));
            if (to != null) p = cb.and(p, cb.lessThanOrEqualTo(root.get("createdAt"), to));
            return p;
        };
    }

    // Mặc định luôn loại bỏ course đã xóa mềm — nên áp dụng cho MỌI query public
    public static Specification<CourseEntity> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // Lọc theo tổ chức, dùng subquery vì bảng liên kết M-N tách riêng
    public static Specification<CourseEntity> belongsToOrganization(Long organizationId) {
        return (root, query, cb) -> {
            if (organizationId == null) return cb.conjunction();

            Subquery<Long> subquery = query.subquery(Long.class);
            Root<OrganizationCourseEntity> ocRoot = subquery.from(OrganizationCourseEntity.class);
            subquery.select(ocRoot.get("courseId"))
                    .where(cb.equal(ocRoot.get("organizationId"), organizationId));

            return root.get("id").in(subquery);
        };
    }

    // Gộp toàn bộ filter từ criteria — dùng chung cho mọi API search course
    public static Specification<CourseEntity> withCriteria(CourseSearchCriteria criteria) {
        return Specification
                .where(notDeleted())
                .and(titleContains(criteria.title()))
                .and(statusEquals(criteria.status()))
                .and(teacherIdEquals(criteria.teacherId()))
                .and(isPublicEquals(criteria.isPublic()))
                .and(priceBetween(criteria.priceFrom(), criteria.priceTo()))
                .and(createdBetween(criteria.createdFrom(), criteria.createdTo()));
    }
    public static Specification<CourseEntity> isPubliclyVisible() {
        return (root, query, cb) -> {
            // Chỉ lấy trạng thái PUBLISHED và ARCHIVED
            return root.get("status").in(CourseStatus.PUBLISHED, CourseStatus.ARCHIVED);
        };
    }
}