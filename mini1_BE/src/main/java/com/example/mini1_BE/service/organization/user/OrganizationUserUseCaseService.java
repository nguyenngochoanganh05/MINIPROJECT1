package com.example.mini1_BE.service.organization.user;

import com.example.mini1_BE.dto.organization.user.OrganizationUser;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.UserCriteria;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationUserUseCaseService {
    OrganizationUserCommandService organizationUserCommandService;
    OrganizationUserQueryService organizationUserQueryService;
    public List<OrganizationUser> findAll(String search) {
        return organizationUserQueryService.findAll(search);
    }

    @Transactional
    public Page<User> getOrgUsers(Long id, UserCriteria criteria, Pageable pageable) {
        return organizationUserQueryService.getOrgUsers(id,criteria,pageable);
    }

    @Transactional
    public void deleteUser(Long id) {
        organizationUserCommandService.deleteUser(id);
    }
}
