package com.example.mini1_BE.repository.database.organization;

import com.example.mini1_BE.dto.organization.Organization;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrganizationMapper {
    @Mapping(target = "id", ignore = true)
    OrganizationEntity toEntity(Organization organization);
    //@Mapping(source = "roleNames", target = "roleName") // Đổi tên tham số cho tường minh
    Organization toDto(OrganizationEntity entity);

    List<Organization> toDtos(List<OrganizationEntity> list);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "logo", ignore = true)
    void updateEntityFromDto(Organization organization, @MappingTarget OrganizationEntity entity);
}
