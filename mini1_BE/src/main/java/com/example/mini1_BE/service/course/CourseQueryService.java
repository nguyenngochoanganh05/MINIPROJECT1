package com.example.mini1_BE.service.course;

import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseMapper;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CourseQueryService {
    CourseMapper courseMapper;
    CourseRepository courseRepository;
    OrganizationRepository organizationRepository;
    OrganizationUserRepository organizationUserRepository;
    OrganizationCourseRepository organizationCourseRepository;
    UserRepository userRepository;

    @Transactional
    Page<Course> findAll(String search, Pageable pageable){
//        List<CourseEntity> list = courseRepository.findAll(search);
//        return courseMapper.toDtos(list);
//        Page<CourseEntity> page = courseRepository.findAll(search, pageable);
//
//        return page.map(courseEntity -> {
//            UserEntity teacher = userRepository.findById(courseEntity.getTeacherId())
//                    .orElseThrow(()->new RuntimeException("Không tìm thấy giáo viên"));
//            String teacherName = teacher.getFullname();
//            OrganizationCourseEntity organizationCourse = organizationCourseRepository.findByCourseId(courseEntity.getId())
//                    .orElseThrow(()->new RuntimeException("Không tìm thấy"));
//            Long orgId = organizationCourse.getOrganizationId();
//            OrganizationEntity organizationEntity = organizationRepository.findById(orgId)
//                    .orElseThrow(()->new RuntimeException("Không tìm thấy tổ chức"));
//            String orgName = organizationEntity.getName();
//            return courseMapper.toDto(courseEntity, teacherName, orgId, orgName);
//        } );
        Page<CourseEntity> page = courseRepository.findAll(search, pageable);
        if (page.isEmpty()) return page.map(c -> null);

        // 1. Thu thập tất cả ID cần thiết từ trang hiện tại
        List<Long> courseIds = page.getContent().stream().map(CourseEntity::getId).toList();
        List<Long> teacherIds = page.getContent().stream().map(CourseEntity::getTeacherId).distinct().toList();

        // 2. Fetch toàn bộ dữ liệu phụ một lần duy nhất
        Map<Long, UserEntity> teacherMap = userRepository.findAllById(teacherIds)
                .stream().collect(Collectors.toMap(UserEntity::getId, t -> t));

        Map<Long, OrganizationCourseEntity> orgCourseMap = organizationCourseRepository.findByCourseIdIn(courseIds)
                .stream().collect(Collectors.toMap(OrganizationCourseEntity::getCourseId, oc -> oc));

        List<Long> orgIds = orgCourseMap.values().stream().map(OrganizationCourseEntity::getOrganizationId).distinct().toList();
        Map<Long, OrganizationEntity> orgMap = organizationRepository.findAllById(orgIds)
                .stream().collect(Collectors.toMap(OrganizationEntity::getId, o -> o));

        // 3. Map dữ liệu vào DTO
        return page.map(courseEntity -> {
            UserEntity teacher = teacherMap.get(courseEntity.getTeacherId());
            OrganizationCourseEntity orgCourse = orgCourseMap.get(courseEntity.getId());
            OrganizationEntity org = (orgCourse != null) ? orgMap.get(orgCourse.getOrganizationId()) : null;

            return courseMapper.toDto(
                    courseEntity,
                    teacher != null ? teacher.getFullname() : "N/A",
                    orgCourse != null ? orgCourse.getOrganizationId() : null,
                    org != null ? org.getName() : "N/A"
            );
        });
    }

    @Transactional
    Course findById(Long id){
        CourseEntity courseEntity = courseRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Không tìm thấy Khóa học với id:" + id));
        UserEntity teacher = userRepository.findById(courseEntity.getTeacherId())
                .orElseThrow(()->new RuntimeException("Không tìm thấy giáo viên"));
        String teacherName = teacher.getFullname();
        OrganizationCourseEntity organizationCourse = organizationCourseRepository.findByCourseId(courseEntity.getId())
                .orElseThrow(()->new RuntimeException("Không tìm thấy"));
        Long orgId = organizationCourse.getOrganizationId();
        OrganizationEntity organizationEntity = organizationRepository.findById(orgId)
                .orElseThrow(()->new RuntimeException("Không tìm thấy tổ chức"));
        String orgName = organizationEntity.getName();
        return courseMapper.toDto(courseEntity, teacherName, orgId, orgName);
    }

    @Transactional
    public Page<Course> findByTeacherId(Long teacherId, Pageable pageable) {
        Page<CourseEntity> page = courseRepository.findByTeacherId(teacherId,pageable);
        UserEntity teacher = userRepository.findById(teacherId)
                .orElseThrow(()->new RuntimeException("Không tìm thấy giáo viên"));
        String teacherName = teacher.getFullname();
        OrganizationUserEntity organizationUserEntity = organizationUserRepository.findByUserId(teacherId);
        Long orgId = organizationUserEntity.getOrganizationId();
        OrganizationEntity organizationEntity = organizationRepository.findById(orgId)
                .orElseThrow(()->new RuntimeException("Không tìm thấy tổ chức"));
        String orgName = organizationEntity.getName();
        return page.map(courseEntity -> {
            return courseMapper.toDto(courseEntity, teacherName, orgId, orgName);
        } );
    }

    @Transactional
    public Page<Course> findPublish(String search, Pageable pageable) {
        Page<CourseEntity> page = courseRepository.findAllByStatus(search, pageable);
        if (page.isEmpty()) return page.map(c -> null);

        // 1. Thu thập tất cả ID cần thiết từ trang hiện tại
        List<Long> courseIds = page.getContent().stream().map(CourseEntity::getId).toList();
        List<Long> teacherIds = page.getContent().stream().map(CourseEntity::getTeacherId).distinct().toList();

        // 2. Fetch toàn bộ dữ liệu phụ một lần duy nhất
        Map<Long, UserEntity> teacherMap = userRepository.findAllById(teacherIds)
                .stream().collect(Collectors.toMap(UserEntity::getId, t -> t));

        Map<Long, OrganizationCourseEntity> orgCourseMap = organizationCourseRepository.findByCourseIdIn(courseIds)
                .stream().collect(Collectors.toMap(OrganizationCourseEntity::getCourseId, oc -> oc));

        List<Long> orgIds = orgCourseMap.values().stream().map(OrganizationCourseEntity::getOrganizationId).distinct().toList();
        Map<Long, OrganizationEntity> orgMap = organizationRepository.findAllById(orgIds)
                .stream().collect(Collectors.toMap(OrganizationEntity::getId, o -> o));

        // 3. Map dữ liệu vào DTO
        return page.map(courseEntity -> {
            UserEntity teacher = teacherMap.get(courseEntity.getTeacherId());
            OrganizationCourseEntity orgCourse = orgCourseMap.get(courseEntity.getId());
            OrganizationEntity org = (orgCourse != null) ? orgMap.get(orgCourse.getOrganizationId()) : null;

            return courseMapper.toDto(
                    courseEntity,
                    teacher != null ? teacher.getFullname() : "N/A",
                    orgCourse != null ? orgCourse.getOrganizationId() : null,
                    org != null ? org.getName() : "N/A"
            );
        });
    }
}
