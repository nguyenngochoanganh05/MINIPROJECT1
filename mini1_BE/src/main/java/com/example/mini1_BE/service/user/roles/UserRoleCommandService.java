package com.example.mini1_BE.service.user.roles;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.dto.user.roles.UserRole;
import com.example.mini1_BE.repository.database.roles.RoleEntity;
import com.example.mini1_BE.repository.database.roles.RoleRepository;
import com.example.mini1_BE.repository.database.user.roles.UserRoleEntity;
import com.example.mini1_BE.repository.database.user.roles.UserRoleMapper;
import com.example.mini1_BE.repository.database.user.roles.UserRoleRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserRoleCommandService {
    UserRoleRepository userRoleRepository;
    UserRoleMapper userRoleMapper;
    RoleRepository roleRepository;

    public void updateRole(Long userId, UserRole userRole) {
        UserRoleEntity existing = userRoleRepository.findByUserId(userId);
        if (existing.getRoleId() == 1 && existing.getUserId() == 1){
            throw new RuntimeException("Không thể thay đổi vai trò này!");
        }
        RoleEntity roleEntity = roleRepository.findByName("ROLE_" + userRole.roleName())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy vai trò: " + userRole.roleName()));
        existing.setRoleId(roleEntity.getId());
        //userRoleMapper.updateDtoToEntity(userRole,existing);
        userRoleRepository.save(existing);
    }


    public void deleteRole(Long userId) {
        UserRoleEntity existing = userRoleRepository.findByUserId(userId);
        userRoleRepository.delete(existing);
    }
}
