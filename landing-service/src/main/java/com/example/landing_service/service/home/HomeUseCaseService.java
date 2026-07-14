package com.example.landing_service.service.home;

import com.example.landing_service.controller.home.models.CourseCardResponse;
import com.example.landing_service.controller.home.models.HomeResponse;
import com.example.landing_service.dto.Home;
import com.example.landing_service.repository.database.home.HomeRepository;
import com.example.landing_service.repository.grpc.CourseGrpcService;
import com.hoanganh.protobuf.eduplatform.domain.course.Course;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class HomeUseCaseService {
//    HomeRepository homeRepository;
    CourseGrpcService courseGrpcService;
//    public HomeRepository(CourseGrpcService courseGrpcService) {
//        this.courseGrpcService = courseGrpcService;
//    }
    @Cacheable(
            value = "home",
            key = "#search == null || #search.isBlank() ? 'all' : #search"
    )
    public Home getHome(String search) {
        try {
            List<Course> courses = courseGrpcService.getCourses(search);
            return Home.builder()
                    .featuredCourses(
                            courses.stream()
                                    .map(this::toCourseCard)
                                    .toList()
                    )
                    .build();

        } catch (Exception ex) {

            log.error("Failed to get home data.", ex);

            throw new RuntimeException("Không thể tải dữ liệu trang chủ.", ex);

        }
    }
    @CacheEvict(
            value = "home",
            allEntries = true
    )
    public void clearHomeCache() {

        log.info("Home cache cleared.");

    }
    private CourseCardResponse toCourseCard(Course course) {

        return CourseCardResponse.builder()
                .id(course.getId())
                .title(course.getTitle())
                .thumbnailUrl(course.getThumbnailUrl())
                .price(course.getPrice())
                .teacherName(course.getTeacherName())
                .build();
    }
}
