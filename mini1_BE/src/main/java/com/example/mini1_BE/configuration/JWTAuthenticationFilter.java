package com.example.mini1_BE.configuration;

import com.example.mini1_BE.repository.database.redis.BlacklistedTokenRedisRepository;
import com.example.mini1_BE.utils.JwtUtils;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true) // Tự động thêm final cho các biến
public class JWTAuthenticationFilter extends OncePerRequestFilter {

    // Đã bỏ @Autowired đi vì @RequiredArgsConstructor + makeFinal đã làm thay việc đó
    JwtUtils jwtUtils;
    BlacklistedTokenRedisRepository blacklistedTokenRedisRepo;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String header = request.getHeader("Authorization");
        String token = null;
        String username = null;

        if (header != null && header.startsWith("Bearer ")) {
            token = header.substring(7);

            // 1. [REDIS] Kiểm tra Blacklist (Sửa lại truyền đúng biến token)
            if (blacklistedTokenRedisRepo.existsById(token)) {
                // Sửa cách báo lỗi trong Filter: Trả về 401 và chặn luôn request
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json;charset=UTF-8");
                response.getWriter().write("{\"code\": \"401\", \"message\": \"Token này đã bị đăng xuất!\"}");
                return; // Ngắt không cho đi tiếp vào Controller
            }

            // 2. [JWT] Validate và lấy thông tin
            try {
                if (jwtUtils.validateToken(token)) { // Chú ý: Hàm của bạn tên là validateToken hay validateJwtToken?
                    username = jwtUtils.getUsernameFromToken(token); // Dùng đúng tên hàm bạn đã định nghĩa ở các bước trước
                }
            } catch (Exception e) {
                // Xử lý token hết hạn hoặc sai chữ ký
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json;charset=UTF-8");
                response.getWriter().write("{\"code\": \"401\", \"message\": \"Token không hợp lệ hoặc đã hết hạn!\"}");
                return;
            }
        }

        // 3. Cài đặt ngữ cảnh bảo mật cho Spring
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            // --- THÊM MỚI: ĐỌC QUYỀN TỪ TOKEN VÀ NẠP VÀO SPRING SECURITY ---
            List<GrantedAuthority> authorities = new ArrayList<>();
            try {
                // Gọi hàm lấy Role từ token (Bạn sẽ cần viết thêm hàm này trong JwtUtils)
                String rolesClaim = jwtUtils.getRolesFromToken(token);

                if (rolesClaim != null && !rolesClaim.isEmpty()) {
                    // Tách chuỗi "ROLE_USER,ROLE_ADMIN" thành mảng và gán quyền
                    for (String role : rolesClaim.split(",")) {
                        authorities.add(new SimpleGrantedAuthority(role.trim()));
                    }
                }
            } catch (Exception e) {
                System.out.println("Lỗi khi đọc Role từ token: " + e.getMessage());
            }
            UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(username, null, authorities);
            SecurityContextHolder.getContext().setAuthentication(auth);

            // Cho phép request đi tiếp nếu mọi thứ ổn

        }
        filterChain.doFilter(request, response);        
    }
}