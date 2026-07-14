package com.example.landing_service.controller.home.models;

import com.example.landing_service.dto.Home;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface HomeModelMapper {
    HomeResponse toModel(Home home);
}
