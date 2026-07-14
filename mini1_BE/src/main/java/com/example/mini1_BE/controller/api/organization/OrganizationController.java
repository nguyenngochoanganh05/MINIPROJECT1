package com.example.mini1_BE.controller.api.organization;

import com.example.mini1_BE.common.ListResponse;
import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.organization.models.OrganizationModelMapper;
import com.example.mini1_BE.controller.api.organization.models.OrganizationRequest;
import com.example.mini1_BE.controller.api.organization.models.OrganizationResponse;
import com.example.mini1_BE.dto.organization.Organization;
import com.example.mini1_BE.service.organization.OrganizationUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationController implements OrganizationApi {
    OrganizationUseCaseService organizationUseCaseService;
    OrganizationModelMapper organizationModelMapper;
    @Override
    public ValueResponse<OrganizationResponse> create(OrganizationRequest organizationRequest) {
        Organization organization = organizationModelMapper.toDto(organizationRequest);
        OrganizationResponse response = organizationModelMapper.toModel(organizationUseCaseService.create(organization));
        return ValueResponse.of(response);
    }

    @Override
    public Paging<OrganizationResponse> findAll(String search, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Organization> list = organizationUseCaseService.findAll(search, pageable);
        List<OrganizationResponse> responseList = organizationModelMapper.toModels(list.getContent());
        return Paging.fromSpringPage(list.map(organizationModelMapper::toModel),responseList);
    }

    @Override
    public ValueResponse<OrganizationResponse> findById(Long id) {
        Organization organization = organizationUseCaseService.findById(id);
        return ValueResponse.of(organizationModelMapper.toModel(organization));
    }

    @Override
    public ValueResponse<Void> update(Long id, OrganizationRequest organizationRequest) {
        Organization organization = organizationModelMapper.toDto(organizationRequest);
        organizationUseCaseService.update(id, organization);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> delete(Long id) {
        organizationUseCaseService.delete(id);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> changeLogo(Long id, MultipartFile logo) {
        organizationUseCaseService.changeLogo(id, logo);
        return ValueResponse.of(null);
    }
}
