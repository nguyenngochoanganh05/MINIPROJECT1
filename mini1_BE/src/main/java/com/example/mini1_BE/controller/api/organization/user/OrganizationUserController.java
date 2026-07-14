package com.example.mini1_BE.controller.api.organization.user;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.organization.user.models.OrganizationUserModelMapper;
import com.example.mini1_BE.controller.api.organization.user.models.OrganizationUserRequest;
import com.example.mini1_BE.controller.api.user.models.UserModelMapper;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.service.organization.user.OrganizationUserUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Slf4j
@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class OrganizationUserController implements OrganizationUserApi {
    OrganizationUserModelMapper organizationUserModelMapper;
    OrganizationUserUseCaseService organizationUserUseCaseService;
    UserModelMapper userModelMapper;
//    @Override
//    public ListResponse<OrganizationUserResponse> findAll(String search) {
//        List<OrganizationUser> list = organizationUserUseCaseService.findAll(search);
//        List<OrganizationUserResponse> responses = organizationUserModelMapper.toModels(list);
//        return new ListResponse<>(responses,"Lấy danh sách người dùng của tổ chức thành công","200 OK");
//    }

    @Override
    public Paging<UserResponse> getOrgUsers(Long id, String search, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<User> userPage = organizationUserUseCaseService.getOrgUsers(id,search,pageable);
        List<UserResponse> list = userModelMapper.toModels(userPage.getContent());
        return Paging.fromSpringPage(userPage.map(userModelMapper::toModel),list);
    }

//    @Override
//    public ValueResponse<UserResponse> addUser(Long id) {
//
//        return null;
//    }
//
//    @Override
//    public ValueResponse<Void> modifyStatusAccount(Long id, OrganizationUserRequest request) {
//        return null;
//    }

    @Override
    public ValueResponse<Void> deleteUser(Long id) {
        organizationUserUseCaseService.deleteUser(id);
        return ValueResponse.of(null);
    }
}
