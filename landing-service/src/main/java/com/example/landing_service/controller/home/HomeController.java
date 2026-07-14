package com.example.landing_service.controller.home;

import com.example.landing_service.common.ValueResponse;
import com.example.landing_service.controller.home.models.HomeModelMapper;
import com.example.landing_service.controller.home.models.HomeResponse;
import com.example.landing_service.dto.Home;
import com.example.landing_service.service.home.HomeUseCaseService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class HomeController implements HomeApi{
    HomeUseCaseService homeUseCaseService;
    HomeModelMapper homeModelMapper;
    @Override
    public ValueResponse<HomeResponse> getHome(String search) {
        Home home = homeUseCaseService.getHome(search);
        return ValueResponse.of(homeModelMapper.toModel(home));
    }
}
