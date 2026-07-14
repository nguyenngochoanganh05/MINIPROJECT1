package com.example.mini1_BE.repository.database.user.roles;

import com.example.mini1_BE.repository.database.user.UserEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRoleRepository extends JpaRepository<UserRoleEntity, Long> {

    UserRoleEntity findByUserId(Long userId);

    @Query("""
    SELECT u FROM UserEntity u
    JOIN UserRoleEntity ur ON ur.userId = u.id
    WHERE ur.roleId= :roleId 
""")
    Page<UserEntity> findByRoleId(Long roleId, Pageable pageable);

    // Cập nhật lại câu lệnh Query cho khớp
    @Query("""
    SELECT r.name FROM RoleEntity r
    JOIN UserRoleEntity ur ON ur.roleId = r.id
    WHERE ur.userId = :userId
""")
    String findRoleNameByUserId(Long userId);

    @Query("""
    SELECT ur.userId, r.name 
    FROM RoleEntity r
    JOIN UserRoleEntity ur ON ur.roleId = r.id
    WHERE ur.userId IN :userIds
""")
    List<Object[]> findRoleNamesByUserIds(List<Long> userIds);
}