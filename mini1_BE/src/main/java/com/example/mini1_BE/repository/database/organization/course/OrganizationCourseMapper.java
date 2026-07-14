package com.example.mini1_BE.repository.database.organization.course;

import com.example.mini1_BE.dto.organization.course.OrganizationCourse;
import com.example.mini1_BE.dto.organization.user.OrganizationUser;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrganizationCourseMapper {
    OrganizationCourseEntity toEntity(OrganizationCourse organizationCourse);

    //@Mapping(source = "roleNames", target = "roleName") // Đổi tên tham số cho tường minh
    OrganizationCourse toDto(OrganizationEntity entity);

    //List<OrganizationUser> toDtos(List<OrganizationEntity> list);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromDto(OrganizationCourse organizationCourse, @MappingTarget OrganizationEntity entity);
}
