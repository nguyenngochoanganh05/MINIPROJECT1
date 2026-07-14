package com.example.mini1_BE.configuration;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {
    @Autowired
    private JWTAuthenticationFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                // THÊM ĐOẠN NÀY ĐỂ CHẶN REDIRECT KHI CHƯA ĐĂNG NHẬP
                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint((request, response, authException) -> {
                            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                            response.setContentType("application/json;charset=UTF-8");
                            response.getWriter().write("{\"code\": \"401\", \"message\": \"Bạn chưa đăng nhập hoặc Token không hợp lệ!\"}");
                        })
                )
                .authorizeHttpRequests(authorizeRequests ->
                        authorizeRequests
                                // 1. CÁC API PUBLIC (KHÔNG CẦN TOKEN)
                                // - Cho phép tất cả các method (GET, POST...) truy cập vào các link này:
                                .requestMatchers(
                                        "/",
                                        "/error",
                                        "/api/auth/login",
                                        "/api/auth/refresh-token",
                                        "/api/courses",
                                        "/api/courses/{id}",
                                        "/api/user/me",
                                        "/api/file/url/public",
                                        "/api/notifications/{id}/read",
//                                      "/api/org",
                                        "/api/user/register" // Nếu bạn gọi qua đường dẫn /register
                                ).permitAll()
                                // --- THÊM DÒNG NÀY ĐỂ MỞ KHÓA CHO API GET LIST ---
                                .requestMatchers(HttpMethod.GET, "/api/courses").permitAll()
                                .requestMatchers(HttpMethod.GET, "/api/org").permitAll()
                                .requestMatchers(HttpMethod.GET, "/api/notifications/{id}").permitAll()
                                // - Chỉ cho phép method POST đi qua đường dẫn /api/user (Dành cho chức năng Đăng ký)
                                .requestMatchers(HttpMethod.POST, "/api/user").permitAll()
                                .requestMatchers(HttpMethod.PATCH, "/api/notifications/{id}/read").permitAll()


                                // 2. CÁC API PRIVATE (BẮT BUỘC CÓ TOKEN)
                                // - Ví dụ: Cho phép GET /api/user (Lấy danh sách) hoặc DELETE /api/user/{id} nhưng phải có token
                                // - Câu lệnh anyRequest() sẽ gom TẤT CẢ các đường dẫn và method chưa được liệt kê ở trên vào nhóm cần bảo vệ.
                                .anyRequest().authenticated()
                )

                // 3. Cấu hình OAuth2
                .oauth2Login(oauth2Login -> oauth2Login
                                .userInfoEndpoint(userInfo ->
                                        // Nạp cái Service bạn đã viết
                                        userInfo.userService(oauth2UserService())
                                )
                        // QUAN TRỌNG: Xử lý sau khi login thành công để trả về JWT
                        // .successHandler(successHandler)
                )

                // Cấu hình logout (Xóa token trong Redis tại đây)
                .logout(logout -> logout
                        // .addLogoutHandler(customLogoutHandler)
                        .logoutSuccessUrl("/").permitAll()
                )

        // 4. Thêm JWT Filter vào trước UsernamePasswordAuthenticationFilter
        .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    @Bean
    public OAuth2UserService<OAuth2UserRequest, OAuth2User> oauth2UserService() {
        DefaultOAuth2UserService delegate = new DefaultOAuth2UserService();
        return request -> {
            OAuth2User oauth2User = delegate.loadUser(request);

            // TODO: Custom Logic Here
            // 1. Get registrationId (google, github, etc.)
            String registrationId = request.getClientRegistration().getRegistrationId();
            // 2. Get user attributes
            java.util.Map<String, Object> attributes = oauth2User.getAttributes();
            // 3. Determine unique identifier (e.g., email, id from provider)
            String userIdentifier = null;
            if ("google".equals(registrationId)) {
                userIdentifier = (String) attributes.get("email"); // Google uses email
            } else if ("github".equals(registrationId)) {
                userIdentifier = ((Integer) attributes.get("id")).toString(); // GitHub uses id
                // Or you might use 'login' for username, or 'email' if scope user:email is granted
            }
            // Add logic for other providers

            if (userIdentifier == null) {
                throw new OAuth2AuthenticationException("Cannot determine user identifier from OAuth2 provider: " + registrationId);
            }

            // 4. Check if user exists in your database
            // UserEntity user = userRepository.findByProviderAndProviderId(registrationId, userIdentifier);
            // UserEntity user = userRepository.findByEmail(userIdentifier); // If using email as primary key

            // 5. If user does not exist, create new user record
            // if (user == null) {
            //    user = new UserEntity();
            //    user.setProvider(registrationId);
            //    user.setProviderId(userIdentifier); // Or set email, etc.
            //    user.setName((String) attributes.get("name")); // Assuming 'name' exists
            //    userRepository.save(user);
            // }

            // 6. Update user info if necessary (e.g., update name, avatar_url)
            // user.setLastLogin(LocalDateTime.now());
            // userRepository.save(user);


            // 7. Define authorities/roles for the user
            Set authorities = new HashSet<>();
            authorities.addAll(oauth2User.getAuthorities()); // Keep default authorities from provider
            // authorities.add(new SimpleGrantedAuthority("USER")); // Add a default role
            // If you have roles in your database:
            // user.getRoles().forEach(role -> authorities.add(new SimpleGrantedAuthority("ROLE_" + role.getName())));

            // 8. Return a new OAuth2User or a custom implementation
            // We wrap the original user with potentially updated authorities and a new name attribute key if needed
            String userNameAttributeName = request.getClientRegistration().getProviderDetails().getUserInfoEndpoint().getUserNameAttributeName();
            if (userNameAttributeName == null) {
                // Fallback to a common attribute name if provider doesn't specify one
                userNameAttributeName = "name"; // Or "login" for GitHub
            }

            // Note: DefaultOAuth2User constructor takes authorities, attributes, and nameAttributeKey
            return new DefaultOAuth2User(
                    authorities,
                    attributes, // Use original attributes or modify them
                    userNameAttributeName // Key in attributes that represents the user's name/identifier
            );
        };
    }
}
