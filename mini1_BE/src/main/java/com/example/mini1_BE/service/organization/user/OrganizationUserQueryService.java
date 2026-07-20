package com.example.mini1_BE.service.organization.user;

import com.example.mini1_BE.dto.organization.user.OrganizationUser;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.dto.user.UserCriteria;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserEntity;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserMapper;
import com.example.mini1_BE.repository.database.organization.user.OrganizationUserRepository;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserMapper;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.repository.database.user.UserSpecification;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrganizationUserQueryService {
    OrganizationUserRepository organizationUserRepository;
    OrganizationUserMapper organizationUserMapper;
    UserRoleRepository userRoleRepository;
    UserMapper userMapper;
    UserRepository userRepository;
    public List<OrganizationUser> findAll(String search) {
        //Hiện thực sau cùng vs repository
        return null;
    }

    public Page<User> getOrgUsers(Long id, UserCriteria criteria, Pageable pageable) {
        Specification<UserEntity> spec = Specification
                .where(UserSpecification.belongsToOrganization(id))
                .and(UserSpecification.withCriteria(criteria));
        Page<UserEntity> page = userRepository.findAll( spec, pageable);
        List<Long> userIds = page.getContent().stream().map(UserEntity::getId).toList();

        // Lấy Role Map
        Map<Long, String> roleMap = userRoleRepository.findRoleNamesByUserIds(userIds)
                .stream().collect(Collectors.toMap(r -> (Long) ((Object[]) r)[0], r -> (String) ((Object[]) r)[1]));

        // Lấy Org Info Map
        List<OrganizationUserEntity> orgUsers = organizationUserRepository.findAllByUserIdIn(userIds);
        Map<Long, OrganizationUserEntity> orgUserMap = orgUsers.stream()
                .collect(Collectors.toMap(OrganizationUserEntity::getUserId, ou -> ou));

        return page.map(userEntity -> {
            String roleName = roleMap.getOrDefault(userEntity.getId(), "N/A");
            OrganizationUserEntity ou = orgUserMap.get(userEntity.getId());

            // Lấy tên Org (ở đây bạn có thể dùng lại hàm repository đã có)
            String orgName = (ou != null) ? organizationUserRepository.findOrganizationNameByUserId(userEntity.getId()) : null;
            Long orgId = (ou != null) ? ou.getOrganizationId() : null;

            return userMapper.toDtoFull(userEntity, roleName, orgName, orgId);
        });
    }
}
