package com.example.mini1_BE.repository.database.organization;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrganizationRepository extends JpaRepository<OrganizationEntity,Long> {
    @Query("""
    SELECT o FROM OrganizationEntity o
    WHERE o.name LIKE %:search%
""")
    Page<OrganizationEntity> findAll(String search, Pageable pageable);

    Optional<OrganizationEntity> findByName (String name);


}