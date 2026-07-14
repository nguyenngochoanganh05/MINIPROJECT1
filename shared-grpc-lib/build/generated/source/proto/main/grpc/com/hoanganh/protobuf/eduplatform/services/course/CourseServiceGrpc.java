package com.hoanganh.protobuf.eduplatform.services.course;

import static io.grpc.MethodDescriptor.generateFullMethodName;

/**
 */
@javax.annotation.Generated(
    value = "by gRPC proto compiler (version 1.60.0)",
    comments = "Source: services/course/course_service.proto")
@io.grpc.stub.annotations.GrpcGenerated
public final class CourseServiceGrpc {

  private CourseServiceGrpc() {}

  public static final java.lang.String SERVICE_NAME = "com.hoanganh.protobuf.eduplatform.services.course.CourseService";

  // Static method descriptors that strictly reflect the proto.
  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest,
      com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> getGetCourseByIdMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetCourseById",
      requestType = com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest,
      com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> getGetCourseByIdMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest, com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> getGetCourseByIdMethod;
    if ((getGetCourseByIdMethod = CourseServiceGrpc.getGetCourseByIdMethod) == null) {
      synchronized (CourseServiceGrpc.class) {
        if ((getGetCourseByIdMethod = CourseServiceGrpc.getGetCourseByIdMethod) == null) {
          CourseServiceGrpc.getGetCourseByIdMethod = getGetCourseByIdMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest, com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetCourseById"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse.getDefaultInstance()))
              .setSchemaDescriptor(new CourseServiceMethodDescriptorSupplier("GetCourseById"))
              .build();
        }
      }
    }
    return getGetCourseByIdMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest,
      com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> getGetCoursesMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetCourses",
      requestType = com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest,
      com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> getGetCoursesMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest, com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> getGetCoursesMethod;
    if ((getGetCoursesMethod = CourseServiceGrpc.getGetCoursesMethod) == null) {
      synchronized (CourseServiceGrpc.class) {
        if ((getGetCoursesMethod = CourseServiceGrpc.getGetCoursesMethod) == null) {
          CourseServiceGrpc.getGetCoursesMethod = getGetCoursesMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest, com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetCourses"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse.getDefaultInstance()))
              .setSchemaDescriptor(new CourseServiceMethodDescriptorSupplier("GetCourses"))
              .build();
        }
      }
    }
    return getGetCoursesMethod;
  }

  /**
   * Creates a new async stub that supports all call types for the service
   */
  public static CourseServiceStub newStub(io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<CourseServiceStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<CourseServiceStub>() {
        @java.lang.Override
        public CourseServiceStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new CourseServiceStub(channel, callOptions);
        }
      };
    return CourseServiceStub.newStub(factory, channel);
  }

  /**
   * Creates a new blocking-style stub that supports unary and streaming output calls on the service
   */
  public static CourseServiceBlockingStub newBlockingStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<CourseServiceBlockingStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<CourseServiceBlockingStub>() {
        @java.lang.Override
        public CourseServiceBlockingStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new CourseServiceBlockingStub(channel, callOptions);
        }
      };
    return CourseServiceBlockingStub.newStub(factory, channel);
  }

  /**
   * Creates a new ListenableFuture-style stub that supports unary calls on the service
   */
  public static CourseServiceFutureStub newFutureStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<CourseServiceFutureStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<CourseServiceFutureStub>() {
        @java.lang.Override
        public CourseServiceFutureStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new CourseServiceFutureStub(channel, callOptions);
        }
      };
    return CourseServiceFutureStub.newStub(factory, channel);
  }

  /**
   */
  public interface AsyncService {

    /**
     */
    default void getCourseById(com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetCourseByIdMethod(), responseObserver);
    }

    /**
     * <pre>
     *  rpc CreateCourse (domain.course.CreateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc UpdateCourse (domain.course.UpdateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc DeleteCourse(domain.course.DeleteCourseRequest) returns (domain.common.Response){}
     * </pre>
     */
    default void getCourses(com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetCoursesMethod(), responseObserver);
    }
  }

  /**
   * Base class for the server implementation of the service CourseService.
   */
  public static abstract class CourseServiceImplBase
      implements io.grpc.BindableService, AsyncService {

    @java.lang.Override public final io.grpc.ServerServiceDefinition bindService() {
      return CourseServiceGrpc.bindService(this);
    }
  }

  /**
   * A stub to allow clients to do asynchronous rpc calls to service CourseService.
   */
  public static final class CourseServiceStub
      extends io.grpc.stub.AbstractAsyncStub<CourseServiceStub> {
    private CourseServiceStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected CourseServiceStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new CourseServiceStub(channel, callOptions);
    }

    /**
     */
    public void getCourseById(com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetCourseByIdMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     * <pre>
     *  rpc CreateCourse (domain.course.CreateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc UpdateCourse (domain.course.UpdateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc DeleteCourse(domain.course.DeleteCourseRequest) returns (domain.common.Response){}
     * </pre>
     */
    public void getCourses(com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetCoursesMethod(), getCallOptions()), request, responseObserver);
    }
  }

  /**
   * A stub to allow clients to do synchronous rpc calls to service CourseService.
   */
  public static final class CourseServiceBlockingStub
      extends io.grpc.stub.AbstractBlockingStub<CourseServiceBlockingStub> {
    private CourseServiceBlockingStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected CourseServiceBlockingStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new CourseServiceBlockingStub(channel, callOptions);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse getCourseById(com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetCourseByIdMethod(), getCallOptions(), request);
    }

    /**
     * <pre>
     *  rpc CreateCourse (domain.course.CreateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc UpdateCourse (domain.course.UpdateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc DeleteCourse(domain.course.DeleteCourseRequest) returns (domain.common.Response){}
     * </pre>
     */
    public com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse getCourses(com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetCoursesMethod(), getCallOptions(), request);
    }
  }

  /**
   * A stub to allow clients to do ListenableFuture-style rpc calls to service CourseService.
   */
  public static final class CourseServiceFutureStub
      extends io.grpc.stub.AbstractFutureStub<CourseServiceFutureStub> {
    private CourseServiceFutureStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected CourseServiceFutureStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new CourseServiceFutureStub(channel, callOptions);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse> getCourseById(
        com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetCourseByIdMethod(), getCallOptions()), request);
    }

    /**
     * <pre>
     *  rpc CreateCourse (domain.course.CreateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc UpdateCourse (domain.course.UpdateCourseRequest) returns (domain.course.CourseResponse){}
     *  rpc DeleteCourse(domain.course.DeleteCourseRequest) returns (domain.common.Response){}
     * </pre>
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse> getCourses(
        com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetCoursesMethod(), getCallOptions()), request);
    }
  }

  private static final int METHODID_GET_COURSE_BY_ID = 0;
  private static final int METHODID_GET_COURSES = 1;

  private static final class MethodHandlers<Req, Resp> implements
      io.grpc.stub.ServerCalls.UnaryMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.ServerStreamingMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.ClientStreamingMethod<Req, Resp>,
      io.grpc.stub.ServerCalls.BidiStreamingMethod<Req, Resp> {
    private final AsyncService serviceImpl;
    private final int methodId;

    MethodHandlers(AsyncService serviceImpl, int methodId) {
      this.serviceImpl = serviceImpl;
      this.methodId = methodId;
    }

    @java.lang.Override
    @java.lang.SuppressWarnings("unchecked")
    public void invoke(Req request, io.grpc.stub.StreamObserver<Resp> responseObserver) {
      switch (methodId) {
        case METHODID_GET_COURSE_BY_ID:
          serviceImpl.getCourseById((com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse>) responseObserver);
          break;
        case METHODID_GET_COURSES:
          serviceImpl.getCourses((com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse>) responseObserver);
          break;
        default:
          throw new AssertionError();
      }
    }

    @java.lang.Override
    @java.lang.SuppressWarnings("unchecked")
    public io.grpc.stub.StreamObserver<Req> invoke(
        io.grpc.stub.StreamObserver<Resp> responseObserver) {
      switch (methodId) {
        default:
          throw new AssertionError();
      }
    }
  }

  public static final io.grpc.ServerServiceDefinition bindService(AsyncService service) {
    return io.grpc.ServerServiceDefinition.builder(getServiceDescriptor())
        .addMethod(
          getGetCourseByIdMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.course.GetCourseByIdRequest,
              com.hoanganh.protobuf.eduplatform.domain.course.CourseResponse>(
                service, METHODID_GET_COURSE_BY_ID)))
        .addMethod(
          getGetCoursesMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.course.GetCoursesRequest,
              com.hoanganh.protobuf.eduplatform.domain.course.CourseListResponse>(
                service, METHODID_GET_COURSES)))
        .build();
  }

  private static abstract class CourseServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoFileDescriptorSupplier, io.grpc.protobuf.ProtoServiceDescriptorSupplier {
    CourseServiceBaseDescriptorSupplier() {}

    @java.lang.Override
    public com.google.protobuf.Descriptors.FileDescriptor getFileDescriptor() {
      return com.hoanganh.protobuf.eduplatform.services.course.CourseServiceOuterClass.getDescriptor();
    }

    @java.lang.Override
    public com.google.protobuf.Descriptors.ServiceDescriptor getServiceDescriptor() {
      return getFileDescriptor().findServiceByName("CourseService");
    }
  }

  private static final class CourseServiceFileDescriptorSupplier
      extends CourseServiceBaseDescriptorSupplier {
    CourseServiceFileDescriptorSupplier() {}
  }

  private static final class CourseServiceMethodDescriptorSupplier
      extends CourseServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoMethodDescriptorSupplier {
    private final java.lang.String methodName;

    CourseServiceMethodDescriptorSupplier(java.lang.String methodName) {
      this.methodName = methodName;
    }

    @java.lang.Override
    public com.google.protobuf.Descriptors.MethodDescriptor getMethodDescriptor() {
      return getServiceDescriptor().findMethodByName(methodName);
    }
  }

  private static volatile io.grpc.ServiceDescriptor serviceDescriptor;

  public static io.grpc.ServiceDescriptor getServiceDescriptor() {
    io.grpc.ServiceDescriptor result = serviceDescriptor;
    if (result == null) {
      synchronized (CourseServiceGrpc.class) {
        result = serviceDescriptor;
        if (result == null) {
          serviceDescriptor = result = io.grpc.ServiceDescriptor.newBuilder(SERVICE_NAME)
              .setSchemaDescriptor(new CourseServiceFileDescriptorSupplier())
              .addMethod(getGetCourseByIdMethod())
              .addMethod(getGetCoursesMethod())
              .build();
        }
      }
    }
    return result;
  }
}
