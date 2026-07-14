package com.example.mini1_BE.service.organization.user;

import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class OrganizationUserCommandService {
    UserRepository userRepository;
    public void deleteUser(Long id) { //sửa thêm mối quan hệ org-user
        UserEntity userEntity = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Khong tìm thấy người dùng có ID:" + id));
        userEntity.setStatus(AccountStatus.INACTIVE);
    }
}
