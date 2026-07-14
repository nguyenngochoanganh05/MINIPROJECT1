package com.example.landing_service.controller.home;

import com.example.landing_service.common.ValueResponse;
import com.example.landing_service.controller.home.models.HomeResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

//Trang chủ
@RequestMapping("/api/home")
public interface HomeApi {
    @GetMapping
    public ValueResponse<HomeResponse> getHome(@RequestParam(name = "search", defaultValue = "") String search);
}
