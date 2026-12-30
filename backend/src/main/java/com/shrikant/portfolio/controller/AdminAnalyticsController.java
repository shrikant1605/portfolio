package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.VisitorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/analytics")
@RequiredArgsConstructor
public class AdminAnalyticsController {

    private final VisitorService visitorService;

    @GetMapping("/visitors")
    public ApiResponse<Map<String, Object>> getVisitorStats() {
        return ApiResponse.ok(visitorService.getStats());
    }
}
