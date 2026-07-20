package com.example.mini1_BE.repository.database.user;

import com.example.mini1_BE.dto.user.UserCriteria;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;


public class UserSpecification {
    public static Specification<UserEntity> usernameContains(String username) {
        return (root, query, cb) ->
                (username == null || username.isBlank()) ? cb.conjunction() :
                        cb.like(cb.lower(root.get("username")), "%" + username.toLowerCase() + "%");
    }

    public static Specification<UserEntity> emailEquals(String email) {
        return (root, query, cb) ->
                (email == null || email.isBlank()) ? cb.conjunction() : cb.equal(root.get("email"), email);
    }

    public static Specification<UserEntity> fullnameContains(String fullname) {
        return (root, query, cb) ->
                (fullname == null || fullname.isBlank()) ? cb.conjunction() :
                        cb.like(cb.lower(root.get("fullname")), "%" + fullname.toLowerCase() + "%");
    }

    public static Specification<UserEntity> statusEquals(AccountStatus status) {
        return (root, query, cb) ->
                status == null ? cb.conjunction() : cb.equal(root.get("status"), status);
    }

    public static Specification<UserEntity> hasRole(Long roleId) {
        return (root, query, cb) -> {
            if (roleId == null) return cb.conjunction();

            Subquery<Long> subquery = query.subquery(Long.class);
            Root<UserRoleEntity> userRoleRoot = subquery.from(UserRoleEntity.class);
            subquery.select(userRoleRoot.get("userId"))
                    .where(cb.equal(userRoleRoot.get("roleId"), roleId));

            return root.get("id").in(subquery);
        };
    }

    public static Specification<UserEntity> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // Gộp tất cả tiêu chí
    public static Specification<UserEntity> withCriteria(UserCriteria criteria) {
        return Specification
                .where(notDeleted())
                .and(usernameContains(criteria.username()))
                .and(emailEquals(criteria.email()))
                .and(fullnameContains(criteria.fullname()))
                .and(statusEquals(criteria.status()))
                .and(hasRole(criteria.roleId()));
    }
    public static Specification<UserEntity> belongsToOrganization(Long organizationId) {
        return (root, query, cb) -> {
            if (organizationId == null) return cb.conjunction();

            Subquery<Long> subquery = query.subquery(Long.class);
            // Thay 'UserOrganizationEntity' bằng tên Entity liên kết User-Organization của bạn
            Root<OrganizationUserEntity> uoRoot = subquery.from(OrganizationUserEntity.class);
            subquery.select(uoRoot.get("userId"))
                    .where(cb.equal(uoRoot.get("organizationId"), organizationId));

            return root.get("id").in(subquery);
        };
    }
}
