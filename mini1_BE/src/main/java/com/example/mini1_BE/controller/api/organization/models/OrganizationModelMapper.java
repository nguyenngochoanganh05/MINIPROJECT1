package com.example.mini1_BE.controller.api.organization.models;

import com.example.mini1_BE.dto.organization.Organization;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrganizationModelMapper {
    Organization toDto (OrganizationRequest organizationRequest);
    List<OrganizationResponse> toModels (List<Organization> list);

    OrganizationResponse toModel(Organization organization);
}
