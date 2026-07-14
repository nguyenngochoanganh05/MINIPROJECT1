package com.example.mini1_BE.repository.database.organization.user;

import com.example.mini1_BE.repository.database.user.UserEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrganizationUserRepository extends JpaRepository<OrganizationUserEntity,Long> {
    @Query("""
    SELECT u FROM UserEntity u
    JOIN OrganizationUserEntity ou ON ou.userId = u.id
    WHERE ou.organizationId = :id 
    AND (:search IS NULL OR :search = '' OR u.fullname LIKE %:search%)
""")
    Page<UserEntity> getOrgUsers(Long id, String search, Pageable pageable);

    @Query("""
    SELECT org.name FROM OrganizationEntity org
    JOIN OrganizationUserEntity ou ON ou.organizationId = org.id
    WHERE ou.userId = :userId
""")
    String findOrganizationNameByUserId(Long userId);
    List<OrganizationUserEntity> findAllByUserIdIn(List<Long> userIds);
    OrganizationUserEntity findByUserId (Long userId);
    Optional<OrganizationUserEntity> findByOrganizationId (Long orgId);

    @Query("""
    SELECT ou.userId FROM OrganizationUserEntity ou
    LEFT JOIN UserRoleEntity ur ON ur.userId = ou.userId
    WHERE (ou.organizationId = :organizationId AND ur.roleId = 2)
""")
    List<Long> findAllAdminIdsByOrganizationId(long organizationId);
}
