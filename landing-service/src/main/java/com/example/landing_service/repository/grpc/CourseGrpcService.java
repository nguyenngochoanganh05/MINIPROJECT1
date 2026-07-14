package com.example.landing_service.repository.grpc;


import com.hoanganh.protobuf.eduplatform.domain.course.Course;
import com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse;
import com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest;
import com.hoanganh.protobuf.eduplatform.services.course.CourseServiceGrpc;
import net.devh.boot.grpc.client.inject.GrpcClient;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class CourseGrpcService {
    @GrpcClient("eduplatform-home-server")
    private CourseServiceGrpc.CourseServiceBlockingStub courseStub;
    public List<Course> getCourses(String search) {
        GetCoursesRequest request = GetCoursesRequest.newBuilder()
                .setSearch(search)
                .setPage(0)
                .setSize(20)
                .build();

        CourseListResponse response = courseStub.getCourses(request);
        return response.getCourseList();
    }
}
