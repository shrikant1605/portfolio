package com.shrikant.portfolio.service;

import com.shrikant.portfolio.dto.request.LoginRequest;
import com.shrikant.portfolio.dto.request.OtpVerifyRequest;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.exception.BadRequestException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final OtpService otpService;
    private final EmailService emailService;
    private final JwtService jwtService;

    @Value("${app.admin.email}")
    private String adminEmail;

    public ApiResponse<Map<String, Object>> login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        String otp = otpService.generateAndStore(request.email());
        emailService.sendOtpEmail(adminEmail, otp);

        return ApiResponse.ok("OTP sent", Map.of("otpSent", true));
    }

    public ApiResponse<Map<String, Object>> verifyOtp(OtpVerifyRequest request, HttpServletResponse response) {
        if (!otpService.validate(request.otp())) {
            throw new BadRequestException("Invalid or expired OTP");
        }

        String jwt = jwtService.generateToken(adminEmail);
        otpService.invalidate();

        Cookie cookie = new Cookie("jwt", jwt);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setAttribute("SameSite", "Strict");
        cookie.setPath("/");
        cookie.setMaxAge(24 * 60 * 60);

        response.addCookie(cookie);

        return ApiResponse.ok("Login successful", Map.of("success", true));
    }

    public ApiResponse<Void> logout(HttpServletResponse response) {
        Cookie cookie = new Cookie("jwt", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setAttribute("SameSite", "Strict");
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);

        return ApiResponse.ok("Logged out successfully", null);
    }
}
