package com.example.mini1_BE.service.user.course;

import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.course.UserCourse;
import com.example.mini1_BE.repository.database.course.CourseEntity;
import com.example.mini1_BE.repository.database.course.CourseMapper;
import com.example.mini1_BE.repository.database.course.CourseRepository;
import com.example.mini1_BE.repository.database.organization.OrganizationEntity;
import com.example.mini1_BE.repository.database.organization.OrganizationRepository;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseEntity;
import com.example.mini1_BE.repository.database.organization.course.OrganizationCourseRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.repository.database.user.course.UserCourseEntity;
import com.example.mini1_BE.repository.database.user.course.UserCourseMapper;
import com.example.mini1_BE.repository.database.user.course.UserCourseRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserCourseQueryService {
    UserCourseMapper userCourseMapper;
    UserCourseRepository userCourseRepository;
    CourseMapper courseMapper;
    UserMapper userMapper;
    UserRepository userRepository;
    OrganizationCourseRepository organizationCourseRepository;
    OrganizationRepository organizationRepository;
    CourseRepository courseRepository;
    public Page<UserCourse> findAll(String search, Pageable pageable){
        Page<UserCourseEntity> userCourseEntities = userCourseRepository.findAll(search, pageable);

        if (userCourseEntities.isEmpty()) {
            return Page.empty();
        }

        Set<Long> courseIds = userCourseEntities.stream()
                .map(UserCourseEntity::getCourseId)
                .collect(Collectors.toSet());

        // Lấy map tên khóa học: <ID, Title>
        Map<Long, String> courseNameMap = courseRepository.findAllById(courseIds).stream()
                .collect(Collectors.toMap(CourseEntity::getId, CourseEntity::getTitle));

        // Map sang DTO và gán tên khóa học
        return userCourseEntities.map(entity -> {
            // Sử dụng getOrDefault để tránh null hoặc gán giá trị mặc định nếu không tìm thấy
            String courseName = courseNameMap.getOrDefault(entity.getCourseId(), "N/A");
            return userCourseMapper.toDto(entity, courseName);
        });
    }
    public UserCourse findById(Long id){
        CourseEntity course = courseRepository.findById(id).orElseThrow(()->new RuntimeException("Không tìm thấy khóa học"));
        return userCourseRepository.findById(id)
                .map(courseEntity -> userCourseMapper.toDto(courseEntity, course.getTitle()))
                .orElseThrow(() -> new RuntimeException("Không tìm thấy"));
    }

    public Page<Course> findByIdUserId(Long userId, Pageable pageable){
        Page<CourseEntity> page = userCourseRepository.findByUserId(userId, pageable);
        if (page.isEmpty()) return page.map(c -> null);

        // Batch Fetching để tối ưu hiệu suất
        var courseIds = page.getContent().stream().map(CourseEntity::getId).toList();
        var teacherIds = page.getContent().stream().map(CourseEntity::getTeacherId).distinct().toList();

        Map<Long, UserEntity> teacherMap = userRepository.findAllById(teacherIds)
                .stream().collect(Collectors.toMap(UserEntity::getId, t -> t));

        Map<Long, Long> orgCourseMap = organizationCourseRepository.findByCourseIdIn(courseIds)
                .stream().collect(Collectors.toMap(OrganizationCourseEntity::getCourseId, OrganizationCourseEntity::getOrganizationId));

        Map<Long, OrganizationEntity> orgMap = organizationRepository.findAllById(orgCourseMap.values())
                .stream().collect(Collectors.toMap(OrganizationEntity::getId, o -> o));

        return page.map(courseEntity -> {
            UserEntity teacher = teacherMap.get(courseEntity.getTeacherId());
            Long orgId = orgCourseMap.get(courseEntity.getId());
            OrganizationEntity org = (orgId != null) ? orgMap.get(orgId) : null;

            return courseMapper.toDto(
                    courseEntity,
                    teacher != null ? teacher.getFullname() : "N/A",
                    orgId,
                    org != null ? org.getName() : "N/A"
            );
        });
    }

    public Page<User> findByIdCourseId(Long courseId, Pageable pageable){
        Page<UserEntity> list = userCourseRepository.findByCourseId(courseId,pageable);
        return list.map(userMapper::toDtoPage);
    }
}
