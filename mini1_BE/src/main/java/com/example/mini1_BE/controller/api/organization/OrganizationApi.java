package com.example.mini1_BE.controller.api.organization;

import com.example.mini1_BE.common.ListResponse;
import com.example.mini1_BE.common.Paging;
import com.example.mini1_BE.common.ValueResponse;
import com.example.mini1_BE.controller.api.organization.models.OrganizationRequest;
import com.example.mini1_BE.controller.api.organization.models.OrganizationResponse;
import com.example.mini1_BE.controller.api.organization.user.models.OrganizationUserRequest;
import com.example.mini1_BE.dto.organization.Organization;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "the organization")
@RequestMapping("/api/org")
public interface OrganizationApi {
    @PostMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    ValueResponse<OrganizationResponse> create (@RequestBody @Valid OrganizationRequest organizationRequest);

    @GetMapping
    Paging<OrganizationResponse> findAll(@RequestParam(name = "search", defaultValue = "") String search,
                                         @RequestParam(name = "page", defaultValue = "1") int page,
                                         @RequestParam(name = "size", defaultValue = "10") int size);

    @GetMapping("/{id}")
    ValueResponse<OrganizationResponse>  findById (@PathVariable("id") Long id);

    @PatchMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    ValueResponse<Void> update (@PathVariable("id") Long id, @RequestBody @Valid OrganizationRequest organizationRequest);

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    ValueResponse<Void> delete (@PathVariable("id") Long id);

        //về thêm changeLogo
        @PatchMapping("/{id}/logo")
        ValueResponse<Void> changeLogo (@PathVariable("id") Long id,@RequestPart("logo") MultipartFile logo);
    }
