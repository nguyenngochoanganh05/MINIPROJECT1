package com.example.mini1_BE.service.organization;

import com.example.mini1_BE.dto.organization.Organization;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationMapper;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationQueryService {
    OrganizationRepository organizationRepository;
    OrganizationMapper organizationMapper;
    @Transactional
    public Page<Organization> findAll(String search, Pageable pageable) {
        Page<OrganizationEntity> organizationEntityPage = organizationRepository.findAll(search, pageable);
        return organizationEntityPage.map(organizationMapper::toDto);
    }

    public Organization findById(Long id) {
        OrganizationEntity organization = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy tổ chức" ));
        return organizationMapper.toDto(organization);
    }
}
