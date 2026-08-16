package com.shrikant.portfolio.service;

import com.shrikant.portfolio.dto.request.ContactRequest;
import com.shrikant.portfolio.dto.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final EmailService emailService;

    public ApiResponse<Void> sendContactMessage(ContactRequest request) {
        emailService.sendContactEmail(request.name(), request.email(), request.message());
        return ApiResponse.ok("Message sent successfully", null);
    }
}
