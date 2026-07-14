package com.hoanganh.protobuf.eduplatform.services.user;

import static io.grpc.MethodDescriptor.generateFullMethodName;

/**
 */
@javax.annotation.Generated(
    value = "by gRPC proto compiler (version 1.60.0)",
    comments = "Source: services/user/user_service.proto")
@io.grpc.stub.annotations.GrpcGenerated
public final class UserServiceGrpc {

  private UserServiceGrpc() {}

  public static final java.lang.String SERVICE_NAME = "com.hoanganh.protobuf.eduplatform.services.user.UserService";

  // Static method descriptors that strictly reflect the proto.
  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetUserByIdMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetUserById",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetUserByIdMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetUserByIdMethod;
    if ((getGetUserByIdMethod = UserServiceGrpc.getGetUserByIdMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getGetUserByIdMethod = UserServiceGrpc.getGetUserByIdMethod) == null) {
          UserServiceGrpc.getGetUserByIdMethod = getGetUserByIdMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetUserById"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("GetUserById"))
              .build();
        }
      }
    }
    return getGetUserByIdMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> getGetUsersMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetUsers",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> getGetUsersMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> getGetUsersMethod;
    if ((getGetUsersMethod = UserServiceGrpc.getGetUsersMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getGetUsersMethod = UserServiceGrpc.getGetUsersMethod) == null) {
          UserServiceGrpc.getGetUsersMethod = getGetUsersMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetUsers"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("GetUsers"))
              .build();
        }
      }
    }
    return getGetUsersMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getCreateUserMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "CreateUser",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getCreateUserMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getCreateUserMethod;
    if ((getCreateUserMethod = UserServiceGrpc.getCreateUserMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getCreateUserMethod = UserServiceGrpc.getCreateUserMethod) == null) {
          UserServiceGrpc.getCreateUserMethod = getCreateUserMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "CreateUser"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("CreateUser"))
              .build();
        }
      }
    }
    return getCreateUserMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "UpdateUser",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserMethod;
    if ((getUpdateUserMethod = UserServiceGrpc.getUpdateUserMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getUpdateUserMethod = UserServiceGrpc.getUpdateUserMethod) == null) {
          UserServiceGrpc.getUpdateUserMethod = getUpdateUserMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "UpdateUser"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("UpdateUser"))
              .build();
        }
      }
    }
    return getUpdateUserMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getChangePasswordMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "ChangePassword",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getChangePasswordMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getChangePasswordMethod;
    if ((getChangePasswordMethod = UserServiceGrpc.getChangePasswordMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getChangePasswordMethod = UserServiceGrpc.getChangePasswordMethod) == null) {
          UserServiceGrpc.getChangePasswordMethod = getChangePasswordMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "ChangePassword"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("ChangePassword"))
              .build();
        }
      }
    }
    return getChangePasswordMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getResetPasswordMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "ResetPassword",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getResetPasswordMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getResetPasswordMethod;
    if ((getResetPasswordMethod = UserServiceGrpc.getResetPasswordMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getResetPasswordMethod = UserServiceGrpc.getResetPasswordMethod) == null) {
          UserServiceGrpc.getResetPasswordMethod = getResetPasswordMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "ResetPassword"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("ResetPassword"))
              .build();
        }
      }
    }
    return getResetPasswordMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getSearchUserMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "SearchUser",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getSearchUserMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getSearchUserMethod;
    if ((getSearchUserMethod = UserServiceGrpc.getSearchUserMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getSearchUserMethod = UserServiceGrpc.getSearchUserMethod) == null) {
          UserServiceGrpc.getSearchUserMethod = getSearchUserMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "SearchUser"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("SearchUser"))
              .build();
        }
      }
    }
    return getSearchUserMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserRoleMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "UpdateUserRole",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserRoleMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserRoleMethod;
    if ((getUpdateUserRoleMethod = UserServiceGrpc.getUpdateUserRoleMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getUpdateUserRoleMethod = UserServiceGrpc.getUpdateUserRoleMethod) == null) {
          UserServiceGrpc.getUpdateUserRoleMethod = getUpdateUserRoleMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "UpdateUserRole"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("UpdateUserRole"))
              .build();
        }
      }
    }
    return getUpdateUserRoleMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserStatusMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "UpdateUserStatus",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserStatusMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUpdateUserStatusMethod;
    if ((getUpdateUserStatusMethod = UserServiceGrpc.getUpdateUserStatusMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getUpdateUserStatusMethod = UserServiceGrpc.getUpdateUserStatusMethod) == null) {
          UserServiceGrpc.getUpdateUserStatusMethod = getUpdateUserStatusMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "UpdateUserStatus"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("UpdateUserStatus"))
              .build();
        }
      }
    }
    return getUpdateUserStatusMethod;
  }

  private static volatile io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetProfileMethod;

  @io.grpc.stub.annotations.RpcMethod(
      fullMethodName = SERVICE_NAME + '/' + "GetProfile",
      requestType = com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest.class,
      responseType = com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.class,
      methodType = io.grpc.MethodDescriptor.MethodType.UNARY)
  public static io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest,
      com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetProfileMethod() {
    io.grpc.MethodDescriptor<com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getGetProfileMethod;
    if ((getGetProfileMethod = UserServiceGrpc.getGetProfileMethod) == null) {
      synchronized (UserServiceGrpc.class) {
        if ((getGetProfileMethod = UserServiceGrpc.getGetProfileMethod) == null) {
          UserServiceGrpc.getGetProfileMethod = getGetProfileMethod =
              io.grpc.MethodDescriptor.<com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest, com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>newBuilder()
              .setType(io.grpc.MethodDescriptor.MethodType.UNARY)
              .setFullMethodName(generateFullMethodName(SERVICE_NAME, "GetProfile"))
              .setSampledToLocalTracing(true)
              .setRequestMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest.getDefaultInstance()))
              .setResponseMarshaller(io.grpc.protobuf.ProtoUtils.marshaller(
                  com.hoanganh.protobuf.eduplatform.domain.user.UserResponse.getDefaultInstance()))
              .setSchemaDescriptor(new UserServiceMethodDescriptorSupplier("GetProfile"))
              .build();
        }
      }
    }
    return getGetProfileMethod;
  }

  /**
   * Creates a new async stub that supports all call types for the service
   */
  public static UserServiceStub newStub(io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<UserServiceStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<UserServiceStub>() {
        @java.lang.Override
        public UserServiceStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new UserServiceStub(channel, callOptions);
        }
      };
    return UserServiceStub.newStub(factory, channel);
  }

  /**
   * Creates a new blocking-style stub that supports unary and streaming output calls on the service
   */
  public static UserServiceBlockingStub newBlockingStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<UserServiceBlockingStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<UserServiceBlockingStub>() {
        @java.lang.Override
        public UserServiceBlockingStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new UserServiceBlockingStub(channel, callOptions);
        }
      };
    return UserServiceBlockingStub.newStub(factory, channel);
  }

  /**
   * Creates a new ListenableFuture-style stub that supports unary calls on the service
   */
  public static UserServiceFutureStub newFutureStub(
      io.grpc.Channel channel) {
    io.grpc.stub.AbstractStub.StubFactory<UserServiceFutureStub> factory =
      new io.grpc.stub.AbstractStub.StubFactory<UserServiceFutureStub>() {
        @java.lang.Override
        public UserServiceFutureStub newStub(io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
          return new UserServiceFutureStub(channel, callOptions);
        }
      };
    return UserServiceFutureStub.newStub(factory, channel);
  }

  /**
   */
  public interface AsyncService {

    /**
     */
    default void getUserById(com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetUserByIdMethod(), responseObserver);
    }

    /**
     */
    default void getUsers(com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetUsersMethod(), responseObserver);
    }

    /**
     */
    default void createUser(com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getCreateUserMethod(), responseObserver);
    }

    /**
     */
    default void updateUser(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getUpdateUserMethod(), responseObserver);
    }

    /**
     */
    default void changePassword(com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getChangePasswordMethod(), responseObserver);
    }

    /**
     */
    default void resetPassword(com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getResetPasswordMethod(), responseObserver);
    }

    /**
     */
    default void searchUser(com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getSearchUserMethod(), responseObserver);
    }

    /**
     */
    default void updateUserRole(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getUpdateUserRoleMethod(), responseObserver);
    }

    /**
     */
    default void updateUserStatus(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getUpdateUserStatusMethod(), responseObserver);
    }

    /**
     */
    default void getProfile(com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ServerCalls.asyncUnimplementedUnaryCall(getGetProfileMethod(), responseObserver);
    }
  }

  /**
   * Base class for the server implementation of the service UserService.
   */
  public static abstract class UserServiceImplBase
      implements io.grpc.BindableService, AsyncService {

    @java.lang.Override public final io.grpc.ServerServiceDefinition bindService() {
      return UserServiceGrpc.bindService(this);
    }
  }

  /**
   * A stub to allow clients to do asynchronous rpc calls to service UserService.
   */
  public static final class UserServiceStub
      extends io.grpc.stub.AbstractAsyncStub<UserServiceStub> {
    private UserServiceStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected UserServiceStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new UserServiceStub(channel, callOptions);
    }

    /**
     */
    public void getUserById(com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetUserByIdMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void getUsers(com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetUsersMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void createUser(com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getCreateUserMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void updateUser(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getUpdateUserMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void changePassword(com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getChangePasswordMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void resetPassword(com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getResetPasswordMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void searchUser(com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getSearchUserMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void updateUserRole(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getUpdateUserRoleMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void updateUserStatus(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getUpdateUserStatusMethod(), getCallOptions()), request, responseObserver);
    }

    /**
     */
    public void getProfile(com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest request,
        io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> responseObserver) {
      io.grpc.stub.ClientCalls.asyncUnaryCall(
          getChannel().newCall(getGetProfileMethod(), getCallOptions()), request, responseObserver);
    }
  }

  /**
   * A stub to allow clients to do synchronous rpc calls to service UserService.
   */
  public static final class UserServiceBlockingStub
      extends io.grpc.stub.AbstractBlockingStub<UserServiceBlockingStub> {
    private UserServiceBlockingStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected UserServiceBlockingStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new UserServiceBlockingStub(channel, callOptions);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse getUserById(com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetUserByIdMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse getUsers(com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetUsersMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse createUser(com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getCreateUserMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse updateUser(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getUpdateUserMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse changePassword(com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getChangePasswordMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse resetPassword(com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getResetPasswordMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse searchUser(com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getSearchUserMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse updateUserRole(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getUpdateUserRoleMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse updateUserStatus(com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getUpdateUserStatusMethod(), getCallOptions(), request);
    }

    /**
     */
    public com.hoanganh.protobuf.eduplatform.domain.user.UserResponse getProfile(com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest request) {
      return io.grpc.stub.ClientCalls.blockingUnaryCall(
          getChannel(), getGetProfileMethod(), getCallOptions(), request);
    }
  }

  /**
   * A stub to allow clients to do ListenableFuture-style rpc calls to service UserService.
   */
  public static final class UserServiceFutureStub
      extends io.grpc.stub.AbstractFutureStub<UserServiceFutureStub> {
    private UserServiceFutureStub(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      super(channel, callOptions);
    }

    @java.lang.Override
    protected UserServiceFutureStub build(
        io.grpc.Channel channel, io.grpc.CallOptions callOptions) {
      return new UserServiceFutureStub(channel, callOptions);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getUserById(
        com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetUserByIdMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse> getUsers(
        com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetUsersMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> createUser(
        com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getCreateUserMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> updateUser(
        com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getUpdateUserMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> changePassword(
        com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getChangePasswordMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> resetPassword(
        com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getResetPasswordMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> searchUser(
        com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getSearchUserMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> updateUserRole(
        com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getUpdateUserRoleMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> updateUserStatus(
        com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getUpdateUserStatusMethod(), getCallOptions()), request);
    }

    /**
     */
    public com.google.common.util.concurrent.ListenableFuture<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse> getProfile(
        com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest request) {
      return io.grpc.stub.ClientCalls.futureUnaryCall(
          getChannel().newCall(getGetProfileMethod(), getCallOptions()), request);
    }
  }

  private static final int METHODID_GET_USER_BY_ID = 0;
  private static final int METHODID_GET_USERS = 1;
  private static final int METHODID_CREATE_USER = 2;
  private static final int METHODID_UPDATE_USER = 3;
  private static final int METHODID_CHANGE_PASSWORD = 4;
  private static final int METHODID_RESET_PASSWORD = 5;
  private static final int METHODID_SEARCH_USER = 6;
  private static final int METHODID_UPDATE_USER_ROLE = 7;
  private static final int METHODID_UPDATE_USER_STATUS = 8;
  private static final int METHODID_GET_PROFILE = 9;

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
        case METHODID_GET_USER_BY_ID:
          serviceImpl.getUserById((com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_GET_USERS:
          serviceImpl.getUsers((com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse>) responseObserver);
          break;
        case METHODID_CREATE_USER:
          serviceImpl.createUser((com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_UPDATE_USER:
          serviceImpl.updateUser((com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_CHANGE_PASSWORD:
          serviceImpl.changePassword((com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_RESET_PASSWORD:
          serviceImpl.resetPassword((com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_SEARCH_USER:
          serviceImpl.searchUser((com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_UPDATE_USER_ROLE:
          serviceImpl.updateUserRole((com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_UPDATE_USER_STATUS:
          serviceImpl.updateUserStatus((com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
          break;
        case METHODID_GET_PROFILE:
          serviceImpl.getProfile((com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest) request,
              (io.grpc.stub.StreamObserver<com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>) responseObserver);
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
          getGetUserByIdMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.GetUserByIdRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_GET_USER_BY_ID)))
        .addMethod(
          getGetUsersMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.GetUsersRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserListResponse>(
                service, METHODID_GET_USERS)))
        .addMethod(
          getCreateUserMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.CreateUserRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_CREATE_USER)))
        .addMethod(
          getUpdateUserMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_UPDATE_USER)))
        .addMethod(
          getChangePasswordMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.ChangePasswordRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_CHANGE_PASSWORD)))
        .addMethod(
          getResetPasswordMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.ResetPasswordRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_RESET_PASSWORD)))
        .addMethod(
          getSearchUserMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.SearchUserRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_SEARCH_USER)))
        .addMethod(
          getUpdateUserRoleMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserRoleRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_UPDATE_USER_ROLE)))
        .addMethod(
          getUpdateUserStatusMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.UpdateUserStatusRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_UPDATE_USER_STATUS)))
        .addMethod(
          getGetProfileMethod(),
          io.grpc.stub.ServerCalls.asyncUnaryCall(
            new MethodHandlers<
              com.hoanganh.protobuf.eduplatform.domain.user.GetProfileRequest,
              com.hoanganh.protobuf.eduplatform.domain.user.UserResponse>(
                service, METHODID_GET_PROFILE)))
        .build();
  }

  private static abstract class UserServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoFileDescriptorSupplier, io.grpc.protobuf.ProtoServiceDescriptorSupplier {
    UserServiceBaseDescriptorSupplier() {}

    @java.lang.Override
    public com.google.protobuf.Descriptors.FileDescriptor getFileDescriptor() {
      return com.hoanganh.protobuf.eduplatform.services.user.UserServiceOuterClass.getDescriptor();
    }

    @java.lang.Override
    public com.google.protobuf.Descriptors.ServiceDescriptor getServiceDescriptor() {
      return getFileDescriptor().findServiceByName("UserService");
    }
  }

  private static final class UserServiceFileDescriptorSupplier
      extends UserServiceBaseDescriptorSupplier {
    UserServiceFileDescriptorSupplier() {}
  }

  private static final class UserServiceMethodDescriptorSupplier
      extends UserServiceBaseDescriptorSupplier
      implements io.grpc.protobuf.ProtoMethodDescriptorSupplier {
    private final java.lang.String methodName;

    UserServiceMethodDescriptorSupplier(java.lang.String methodName) {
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
      synchronized (UserServiceGrpc.class) {
        result = serviceDescriptor;
        if (result == null) {
          serviceDescriptor = result = io.grpc.ServiceDescriptor.newBuilder(SERVICE_NAME)
              .setSchemaDescriptor(new UserServiceFileDescriptorSupplier())
              .addMethod(getGetUserByIdMethod())
              .addMethod(getGetUsersMethod())
              .addMethod(getCreateUserMethod())
              .addMethod(getUpdateUserMethod())
              .addMethod(getChangePasswordMethod())
              .addMethod(getResetPasswordMethod())
              .addMethod(getSearchUserMethod())
              .addMethod(getUpdateUserRoleMethod())
              .addMethod(getUpdateUserStatusMethod())
              .addMethod(getGetProfileMethod())
              .build();
        }
      }
    }
    return result;
  }
}
