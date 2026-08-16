package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.dto.request.LoginRequest;
import com.shrikant.portfolio.dto.request.OtpVerifyRequest;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.AuthService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ApiResponse<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/verify-otp")
    public ApiResponse<Map<String, Object>> verifyOtp(@Valid @RequestBody OtpVerifyRequest request, HttpServletResponse response) {
        return authService.verifyOtp(request, response);
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout(HttpServletResponse response) {
        return authService.logout(response);
    }

    @GetMapping("/me")
    public ApiResponse<?> getCurrentUser() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return ApiResponse.error("Not authenticated");
        }
        return ApiResponse.ok(Map.of("email", auth.getName()));
    }
}
