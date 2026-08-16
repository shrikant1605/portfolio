package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.entity.Experience;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.ExperienceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/experience")
@RequiredArgsConstructor
public class AdminExperienceController {

    private final ExperienceService service;

    @GetMapping
    public ApiResponse<List<Experience>> getAll() {
        return ApiResponse.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Experience> getById(@PathVariable Long id) {
        return ApiResponse.ok(service.findById(id));
    }

    @PostMapping
    public ApiResponse<Experience> create(@RequestBody Experience experience) {
        return ApiResponse.ok("Created", service.create(experience));
    }

    @PutMapping("/{id}")
    public ApiResponse<Experience> update(@PathVariable Long id, @RequestBody Experience experience) {
        return ApiResponse.ok("Updated", service.update(id, experience));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.ok("Deleted", null);
    }
}
