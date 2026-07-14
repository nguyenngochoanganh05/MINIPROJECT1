package com.example.mini1_BE.controller.api.organization.user.models;

import com.example.mini1_BE.dto.organization.user.OrganizationUser;
import org.mapstruct.Mapper;

import java.util.List;
@Mapper(componentModel = "spring")
public interface OrganizationUserModelMapper {
    OrganizationUser toDto(OrganizationUserRequest organizationUserRequest);
    OrganizationUserResponse toModel (OrganizationUser organizationUser);

    List<OrganizationUserResponse> toModels(List<OrganizationUser> list);
}
