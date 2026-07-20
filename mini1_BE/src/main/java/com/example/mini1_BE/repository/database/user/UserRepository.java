package com.example.mini1_BE.repository.database.user;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, Long>,
        JpaSpecificationExecutor<UserEntity> {
//
//    @Query("""
//SELECT u FROM UserEntity u
//WHERE u.username LIKE %:search%
//""")
//    Page<UserEntity> findAll(String search, Pageable pageable);

    Optional<UserEntity> findByUsername (String username);
    boolean existsByUsername(String username);


}
