package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.entity.SiteSetting;
import com.shrikant.portfolio.service.SiteSettingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/settings")
@RequiredArgsConstructor
public class AdminSettingsController {

    private final SiteSettingService siteSettingService;

    @GetMapping("/resume-url")
    public ApiResponse<Map<String, String>> getResumeUrl() {
        return ApiResponse.ok(Map.of("url", siteSettingService.get("resume_url")));
    }

    @PutMapping("/resume-url")
    public ApiResponse<SiteSetting> updateResumeUrl(@RequestBody Map<String, String> body) {
        String url = body.get("url");
        if (url == null || url.isBlank()) {
            throw new RuntimeException("URL cannot be empty");
        }
        return ApiResponse.ok("Updated", siteSettingService.set("resume_url", url));
    }
}
