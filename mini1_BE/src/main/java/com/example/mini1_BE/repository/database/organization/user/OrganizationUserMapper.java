package com.example.mini1_BE.repository.database.organization.user;

import com.example.mini1_BE.dto.organization.Organization;
import com.example.mini1_BE.dto.organization.user.OrganizationUser;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrganizationUserMapper {
    @Mapping(target = "id", ignore = true)
    OrganizationUserEntity toEntity(OrganizationUser organizationUser);

    //@Mapping(source = "roleNames", target = "roleName") // Đổi tên tham số cho tường minh
    OrganizationUser toDto(OrganizationEntity organizationEntity);

    //List<OrganizationUser> toDtos(List<OrganizationEntity> list);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromDto(OrganizationUser organizationUser, @MappingTarget OrganizationEntity entity);
}
