package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.dto.request.ContactRequest;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public ApiResponse<Void> contact(@Valid @RequestBody ContactRequest request) {
        return contactService.sendContactMessage(request);
    }
}
