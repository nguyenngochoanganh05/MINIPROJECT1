package com.example.mini1_BE.service.user;

import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.dto.user.ForgotPass;
import com.example.mini1_BE.dto.user.Password;
import com.example.mini1_BE.dto.user.RefreshToken;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.enums.AccountStatus;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserUseCaseService {
    UserCommandService userCommandService;
    UserQueryService userQueryService;

    @Transactional
    public User create(User request){
        return userCommandService.create(request);
    }

    @Transactional
    public Page<User> findAll(String search, Pageable pageable){
        return userQueryService.findAll(search, pageable);
    }

    @Transactional
    public User findById(Long Id){
        return userQueryService.findById(Id);
    }

    @Transactional
    public void update(Long Id, User request){
        userCommandService.update(Id, request);
    }

    @Transactional
    public void delete(Long Id){
        userCommandService.delete(Id);
    }

    @Transactional
    public User getMyProfile() {
        return userQueryService.getMyProfile();
    }

    @Transactional
    public void changePassword(Long id, Password pass) {
        userCommandService.changePassword(id,pass);
    }

    @Transactional
    public void changeAvatar(Long id, MultipartFile avatar) {
        userCommandService.changeAvatar(id,avatar);
    }
    @Transactional
    public void forgotPassword(ForgotPass forgotPass) {
        userCommandService.forgotPassword(forgotPass);
    }
    @Transactional
    public User changeUserStatus(Long id, AccountStatus status) {
        return userCommandService.changeUserStatus(id,status);
    }
}
