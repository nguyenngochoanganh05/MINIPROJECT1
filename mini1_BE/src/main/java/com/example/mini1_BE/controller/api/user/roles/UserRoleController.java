package com.example.mini1_BE.controller.api.user.roles;

import com.example.mini1_BE.common.ListResponse;
import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.models.UserModelMapper;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.controller.api.user.roles.models.UserRoleModelMapper;
import com.example.mini1_BE.controller.api.user.roles.models.UserRoleRequest;
import com.example.mini1_BE.controller.api.user.roles.models.UserRoleResponse;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.roles.UserRole;
import com.example.mini1_BE.service.user.roles.UserRoleUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserRoleController implements UserRoleApi{
    UserRoleUseCaseService userRoleUseCaseService;
    UserRoleModelMapper userRoleModelMapper;
    UserModelMapper userModelMapper;
    @Override
    public ValueResponse<UserRoleResponse> findByUserId(Long userId) {
        UserRole response = userRoleUseCaseService.findByUserId(userId);
        return ValueResponse.of(userRoleModelMapper.toModel(response));
    }

    @Override
    public Paging<UserResponse> findByRoleName(String role, int page, int size) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<User> userPage = userRoleUseCaseService.findByRoleName(role, pageable);
        List<UserResponse> list = userModelMapper.toModels(userPage.getContent());
        return Paging.fromSpringPage(userPage.map(userModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<Void> updateRole(Long userId, UserRoleRequest userRoleRequest) {
        UserRole request = userRoleModelMapper.toDto(userRoleRequest);
        userRoleUseCaseService.updateRole(userId, request);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> deleteRole(Long userId) {
        userRoleUseCaseService.deleteRole(userId);
        return ValueResponse.of(null);
    }
}
