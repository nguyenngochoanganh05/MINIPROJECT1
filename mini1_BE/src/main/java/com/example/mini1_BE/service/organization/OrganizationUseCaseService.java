package com.example.mini1_BE.service.organization;

import com.example.mini1_BE.dto.organization.Organization;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationUseCaseService {
    OrganizationCommandService organizationCommandService;
    OrganizationQueryService organizationQueryService;
    @Transactional
    public Organization create(Organization organization) {
        return organizationCommandService.create(organization);
    }

    @Transactional
    public Page<Organization> findAll(String search, Pageable pageable) {
        return organizationQueryService.findAll(search, pageable);
    }

    @Transactional
    public Organization findById(Long id) {
        return organizationQueryService.findById(id);
    }

    @Transactional
    public void update(Long id, Organization organization) {
        organizationCommandService.update(id,organization);
    }

    @Transactional
    public void delete(Long id) {
        organizationCommandService.delete(id);
    }

    @Transactional
    public void changeLogo(Long id, MultipartFile logo) {
        organizationCommandService.changeLogo(id,logo);
    }
}
