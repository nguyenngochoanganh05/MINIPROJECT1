package com.example.mini1_BE.configuration;

import com.example.mini1_BE.enums.AuthProvider;
import com.example.mini1_BE.repository.database.user.UserEntity;
import com.example.mini1_BE.repository.database.user.UserRepository;
import com.example.mini1_BE.service.user.auth.AuthCommandService;
import com.example.mini1_BE.utils.JwtUtils;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.UUID;

@Component
@FieldDefaults(level = AccessLevel.PRIVATE)
public class OAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    AuthCommandService authCommandService;
    @Autowired
    UserRepository userRepository;
    // Thay đổi port nếu frontend của bạn chạy ở port khác
    final String FRONTEND_REDIRECT_URI = "http://localhost:5173/oauth2/redirect";

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");

        // --- BƯỚC 1: XÁC ĐỊNH PROVIDER VÀ LƯU VÀO DATABASE ---
        String registrationId = ((OAuth2AuthenticationToken) authentication).getAuthorizedClientRegistrationId();
        AuthProvider authProvider;
        String providerId = null;

        if ("google".equalsIgnoreCase(registrationId)) {
            authProvider = AuthProvider.GOOGLE;
            providerId = oAuth2User.getAttribute("sub"); // Google dùng "sub" làm ID
//        } else if ("github".equalsIgnoreCase(registrationId)) {
//            authProvider = AuthProvider.GITHUB;
//            Object idObj = oAuth2User.getAttribute("id");
//            providerId = idObj != null ? idObj.toString() : null;
        } else {
            authProvider = AuthProvider.LOCAL;
        }

        // Đảm bảo user được lưu hoặc cập nhật trong MySQL
        authCommandService.processOAuth2PostLogin(email, providerId, authProvider);


        // --- BƯỚC 2: TẠO TOKEN CHO PHIÊN LÀM VIỆC ---
        UserEntity userEntity = userRepository.findByUsername(email)
                .orElseThrow(() -> new RuntimeException("Lỗi: Không tìm thấy User sau khi đăng nhập OAuth2"));

        String accessToken = jwtUtils.generateToken(userEntity); // Truyền Object UserEntity vào!
        String refreshToken = UUID.randomUUID().toString();


        // --- BƯỚC 3: LƯU REFRESH TOKEN VÀO REDIS ---
        authCommandService.saveRefreshTokenToRedis(email, refreshToken);


        // --- BƯỚC 4: REDIRECT VỀ FRONTEND ---
        String targetUrl = UriComponentsBuilder.fromUriString(FRONTEND_REDIRECT_URI)
                .queryParam("accessToken", accessToken)
                .queryParam("refreshToken", refreshToken)
                .build().toUriString();

        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }
}