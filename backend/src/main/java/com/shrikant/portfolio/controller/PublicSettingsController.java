package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.SiteSettingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/public/settings")
@RequiredArgsConstructor
public class PublicSettingsController {

    private final SiteSettingService siteSettingService;

    @GetMapping("/resume-url")
    public ApiResponse<Map<String, String>> getResumeUrl() {
        return ApiResponse.ok(Map.of("url", siteSettingService.get("resume_url")));
    }
}
