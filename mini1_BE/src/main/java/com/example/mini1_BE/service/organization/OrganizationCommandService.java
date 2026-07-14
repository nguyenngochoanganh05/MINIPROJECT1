package com.example.mini1_BE.service.organization;

import com.example.mini1_BE.dto.organization.Organization;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationMapper;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.service.minio.FileMetadataUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class OrganizationCommandService {
    OrganizationRepository organizationRepository;
    OrganizationMapper organizationMapper;
    FileMetadataUseCaseService fileMetadataUseCaseService;
    @Transactional
    public Organization create(Organization organization) {
        OrganizationEntity organizationEntity = organizationMapper.toEntity(organization);
        OrganizationEntity saved = organizationRepository.save(organizationEntity);
        return organizationMapper.toDto(saved);
    }
    @Transactional
    public void update(Long id, Organization organization) {
        OrganizationEntity organizationEntity = organizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy ID:" + id));
        organizationMapper.updateEntityFromDto(organization,organizationEntity);
        organizationRepository.save(organizationEntity);
    }

    @Transactional
    public void delete(Long id) {
        if (!organizationRepository.existsById(id)){
            throw new RuntimeException("Không tìm thấy ID:" + id);
        }
        organizationRepository.deleteById(id);
    }

    @Transactional
    public void changeLogo(Long id, MultipartFile logo) {
        if (logo.isEmpty()) throw new RuntimeException("Không ghi đè!");
        OrganizationEntity organization = organizationRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Không tìm thấy tổ chức"));
        String logoPath = fileMetadataUseCaseService.uploadMultipart(logo.getOriginalFilename(), logo);
        organization.setLogo(logoPath);
        organizationRepository.save(organization);
    }
}
