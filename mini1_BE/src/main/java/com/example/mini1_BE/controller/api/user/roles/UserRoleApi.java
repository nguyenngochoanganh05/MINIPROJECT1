package com.example.mini1_BE.controller.api.user.roles;

import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.user.models.UserResponse;
import com.example.mini1_BE.controller.api.user.roles.models.UserRoleRequest;
import com.example.mini1_BE.controller.api.user.roles.models.UserRoleResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@Tag(name = "user_role")
@RequestMapping("/api/user-role")
public interface UserRoleApi {
    //findAll
    @GetMapping()
    Paging<UserResponse> findByRoleName(@RequestParam(name = "role") String role,
                                        @RequestParam(name = "page", defaultValue = "1") int page,
                                        @RequestParam(name = "size", defaultValue = "10") int size);

    @GetMapping("/user/{userId}")
    ValueResponse<UserRoleResponse> findByUserId(@PathVariable("userId") Long userId);

    @PatchMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN','ADMIN')")
    ValueResponse<Void> updateRole (@PathVariable("userId") Long userId, @RequestBody @Valid UserRoleRequest userRoleRequest);

    @DeleteMapping("/user/{userId}")
    ValueResponse<Void> deleteRole (@PathVariable("userId") Long userId);
}
