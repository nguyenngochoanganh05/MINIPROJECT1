package com.example.mini1_BE.controller.api.user;

import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.models.*;
import com.example.mini1_BE.enums.AccountStatus;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import com.example.mini1_BE.common.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "User", description = "the user api")
@RequestMapping("/api/user")
public interface UserApi {
    @PostMapping("/register")
    ValueResponse<UserResponse> create(
            @RequestBody @Valid UserRequest userRequest
    );

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    Paging<UserResponse> findAll(
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String fullname,
            @RequestParam(required = false) AccountStatus status,
            @RequestParam(required = false) Long roleId,
            @RequestParam(name = "sort", required = false) String sort,
            @RequestParam(name = "page", defaultValue = "1") int page,
            @RequestParam(name = "size", defaultValue = "10") int size);

    @GetMapping("/{id}")
//    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN') or #Id == principal.id")
    ValueResponse<UserResponse> findById(@PathVariable("id") Long Id);

    @PutMapping("/{id}")
//    @PreAuthorize("hasAnyRole('USER','ADMIN', 'SUPER_ADMIN') or #Id == principal.id")
    ValueResponse<Void> update(@PathVariable("id") Long id, @RequestBody @Valid UserUpdateRequest userUpdateRequest);

    @PatchMapping("/{id}")
    ValueResponse<Void> changePassword (@PathVariable("id") Long id, @RequestBody @Valid PasswordRequest passwordRequest);

    @PatchMapping("/avatar/{id}")
    ValueResponse<Void> changeAvatar (@PathVariable("id") Long id, @RequestPart("avatar") MultipartFile avatar);
//    @PutMapping("/{id}")
//    ValueResponse<Void> updatePassword(@PathVariable("id") Long id, @RequestBody @Valid)
    @DeleteMapping ("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')") //xóa luôn trong database
    ValueResponse<Void> delete(@PathVariable("id") Long Id);

    @GetMapping("/me")
    ValueResponse<UserResponse> getMyProfile();

    @PostMapping("/forgot-pass")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    ValueResponse<Void> forgotPassword(@RequestBody @Valid ForgotPassRequest forgotPassRequest);

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    ValueResponse <UserResponse> changeUserStatus (@PathVariable Long id, @RequestParam(name = "status") AccountStatus status);
}