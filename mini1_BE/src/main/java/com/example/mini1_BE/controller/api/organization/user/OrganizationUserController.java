package com.example.mini1_BE.controller.api.organization.user;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.organization.user.models.OrganizationUserModelMapper;
import com.example.mini1_BE.controller.api.user.models.UserModelMapper;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.UserCriteria;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.service.organization.user.OrganizationUserUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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

    @Override
    public Paging<UserResponse> getOrgUsers(Long id, String username, String email, String fullname, AccountStatus status, Long roleId, String sort, int page, int size) {
        Sort sorting = Sort.unsorted();
        if (sort != null && !sort.isEmpty()) {
            String[] parts = sort.split(",");
            String property = parts[0];
            // Mặc định là ASC nếu không có phần thứ 2 hoặc không phải desc
            Sort.Direction direction = (parts.length > 1 && "desc".equalsIgnoreCase(parts[1]))
                    ? Sort.Direction.DESC : Sort.Direction.ASC;
            sorting = Sort.by(direction, property);
        }
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size, sorting);
        UserCriteria criteria = new UserCriteria(
                username,email,fullname,status,roleId);
        Page<User> userPage = organizationUserUseCaseService.getOrgUsers(id,criteria,pageable);
        List<UserResponse> list = userModelMapper.toModels(userPage.getContent());
        return Paging.fromSpringPage(userPage.map(userModelMapper::toModel),list);
    }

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
