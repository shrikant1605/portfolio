package com.shrikant.portfolio.dto.request;

import jakarta.validation.constraints.NotBlank;

public record OtpVerifyRequest(
        @NotBlank(message = "OTP is required")
        String otp
) {}
