package com.example.mini1_BE.controller.grpc.course;

import com.example.mini1_BE.controller.grpc.course.mapper.CourseGrpcMapper;
import com.example.mini1_BE.dto.course.Course;
import com.example.mini1_BE.dto.course.CourseSearchCriteria;
import com.example.mini1_BE.enums.CourseStatus;
import com.example.mini1_BE.service.course.CourseUseCaseService;
import com.hoanganh.protobuf.eduplatform.domain.common.Response;
import com.hoanganh.protobuf.eduplatform.domain.common.ResponseStatus;
import com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse;
import com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse;
import com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest;
import com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest;
import com.hoanganh.protobuf.eduplatform.services.course.CourseServiceGrpc;
import io.grpc.stub.StreamObserver;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.time.LocalDateTime;
import java.util.List;

@GrpcService
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class CourseGrpc extends CourseServiceGrpc.CourseServiceImplBase{
    CourseUseCaseService courseService;

    CourseGrpcMapper mapper;
    @Override
    public void getCourseById(GetCourseByIdRequest request,
                              StreamObserver<CourseResponse> responseObserver) {

        try {

            Course entity = courseService.findById(request.getId());

            CourseResponse response = CourseResponse.newBuilder()
                    .setCourse(mapper.toProto(entity))
                    .setResponse(success())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (Exception ex) {

            responseObserver.onError(ex);

        }
    }

    @Override
    public void getCourses(GetCoursesRequest request,
                           StreamObserver<CourseListResponse> responseObserver) {
        int page = request.getPage();
        int size = request.getSize();
        if(size <= 0){
            size = 20;
        }
        Pageable pageable = PageRequest.of(page,size);
        CourseSearchCriteria criteria = new CourseSearchCriteria("", CourseStatus.ARCHIVED,1L,                            // organizationId (Long - thêm L)
                null, null, null,
                LocalDateTime.now().minusDays(7), // createdFrom (LocalDateTime - ví dụ lấy 7 ngày trước)
                LocalDateTime.now());   
            List<Course> entities = courseService.findAll(criteria, pageable).getContent();
            CourseListResponse.Builder builder =
                    CourseListResponse.newBuilder();
            entities.stream()
                    .map(mapper::toProto)
                    .forEach(builder::addCourse);
            builder.setResponse(success());
            responseObserver.onNext(builder.build());
            responseObserver.onCompleted();

    }

    private Response success() {

        return Response.newBuilder()
                .setCode("200")
                .setStatus(ResponseStatus.SUCCESS)
                .setMessage("Success")
                .build();

    }

}
