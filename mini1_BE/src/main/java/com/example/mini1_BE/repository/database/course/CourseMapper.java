package com.example.mini1_BE.repository.database.course;

import com.example.mini1_BE.dto.course.Course;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CourseMapper {
    @Mapping(target = "id", ignore = true)
    CourseEntity toEntity (Course course);

    @Mapping(target = "courseStatus", source = "courseEntity.status")
    @Mapping(target = "teacherName", source = "teacherName")
    @Mapping(target = "organizationId", source = "orgId")
    @Mapping(target = "organizationName", source = "orgName")
    Course toDto (CourseEntity courseEntity, String teacherName, Long orgId, String orgName);

    List<Course> toDtos (List<CourseEntity> list);
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "public", ignore = true)
    @Mapping(target = "video", ignore = true)
    @Mapping(target = "thumbnail", ignore = true)
    void updateDtotoEntity (Course course, @MappingTarget CourseEntity courseEntity);
}
