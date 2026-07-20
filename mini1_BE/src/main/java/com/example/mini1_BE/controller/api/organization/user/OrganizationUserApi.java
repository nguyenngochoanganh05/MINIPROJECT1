package com.example.mini1_BE.controller.api.organization.user;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.organization.user.models.OrganizationUserRequest;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.enums.AccountStatus;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@Tag(name = "the organization-user")
@RequestMapping("/api/org-user")
public interface OrganizationUserApi {
    // Lấy danh sách user của org đó (chỉ có SUPER_ADMIN và ADMIN org đó dùng)
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    Paging<UserResponse> getOrgUsers (@PathVariable("id") Long id,
                                      @RequestParam(required = false) String username,
                                      @RequestParam(required = false) String email,
                                      @RequestParam(required = false) String fullname,
                                      @RequestParam(required = false) AccountStatus status,
                                      @RequestParam(required = false) Long roleId,
                                      @RequestParam(name = "sort", required = false) String sort,
                                      @RequestParam(name = "page",defaultValue = "1") int page,
                                      @RequestParam(name = "size",defaultValue = "10") int size);

    // Dùng để chỉnh sửa status account (ban acc)
//    @PatchMapping("/{id}")
//    ValueResponse<Void> modifyStatusAccount (@PathVariable("id") Long id, @RequestBody @Valid OrganizationUserRequest request);

    // Dùng để xóa mềm
    @DeleteMapping("/user/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
    ValueResponse<Void> deleteUser (@PathVariable("id") Long id);
}
