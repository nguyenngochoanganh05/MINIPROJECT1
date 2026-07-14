package com.example.mini1_BE.controller.api.user;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.models.*;
import com.example.mini1_BE.dto.user.ForgotPass;
import com.example.mini1_BE.dto.user.Password;
import com.example.mini1_BE.dto.user.User;
import com.example.mini1_BE.enums.AccountStatus;
import com.example.mini1_BE.service.user.UserUseCaseService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.RestController;
import com.example.mini1_BE.common.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

import static org.springframework.web.servlet.function.ServerResponse.status;

@Slf4j
@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserController implements UserApi{
     UserUseCaseService userUseCaseService;
     UserModelMapper userModelMapper;

    @Override
    public ValueResponse<UserResponse> create(UserRequest userRequest)
        {
            log.info(
                    "Đang tạo user với email:{} ", userRequest.email());
            User user = userModelMapper.toDto(userRequest);
            UserResponse userResponse = userModelMapper.toModel(userUseCaseService.create(user));
            return ValueResponse.of(userResponse);
        }
    @Override
    public Paging<UserResponse> findAll(String search,
                                        int page, int size){
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<User> usersPage = userUseCaseService.findAll(search, pageable);
        List<UserResponse> list = userModelMapper.toModels(usersPage.getContent());
        return Paging.fromSpringPage(usersPage.map(userModelMapper::toModel),list);
    }

    @Override
    public ValueResponse<UserResponse> findById(Long Id){
         User user = userUseCaseService.findById(Id);
         UserResponse userResponse = userModelMapper.toModel(user);
         return ValueResponse.of(userResponse);
    }

    @Override
    public ValueResponse<Void> update(Long id, @Valid UserUpdateRequest userUpdateRequest){
        log.info("Dang cap nhat user co id:{}", id);// sửa thành log
        User user = userModelMapper.toDtoUpdate(userUpdateRequest);
        userUseCaseService.update(id, user);
        return ValueResponse.of(null);
    }
    //void update(@RequestBody @Valid List<UserRequest> userRequest){}


    @Override
    public ValueResponse<Void> changePassword(Long id, PasswordRequest passwordRequest) {
        log.info("Dang cap nhat mật khẩu user co id:{}", id);
        Password pass = userModelMapper.toDtoPass(passwordRequest);
        userUseCaseService.changePassword(id, pass);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> changeAvatar(Long id, MultipartFile avatar) {
        userUseCaseService.changeAvatar(id,avatar);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<Void> delete(Long Id){
        log.info("Dang xoa user co id:{}",Id);
        userUseCaseService.delete(Id);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<UserResponse> getMyProfile() {
        return ValueResponse.of(userModelMapper.toModel(userUseCaseService.getMyProfile()));
    }

    @Override
    public ValueResponse<Void> forgotPassword(ForgotPassRequest forgotPassRequest) {
        ForgotPass forgotPass = userModelMapper.toDtoForgot(forgotPassRequest);
        userUseCaseService.forgotPassword(forgotPass);
        return ValueResponse.of(null);
    }

    @Override
    public ValueResponse<UserResponse> changeUserStatus(Long id, AccountStatus status) {
        User user = userUseCaseService.changeUserStatus(id, status);
        return ValueResponse.of(userModelMapper.toModel(user));
    }
}