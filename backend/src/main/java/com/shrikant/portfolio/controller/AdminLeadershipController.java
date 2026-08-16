package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.entity.Leadership;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.LeadershipService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/leadership")
@RequiredArgsConstructor
public class AdminLeadershipController {

    private final LeadershipService service;

    @GetMapping
    public ApiResponse<List<Leadership>> getAll() {
        return ApiResponse.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Leadership> getById(@PathVariable Long id) {
        return ApiResponse.ok(service.findById(id));
    }

    @PostMapping
    public ApiResponse<Leadership> create(@RequestBody Leadership leadership) {
        return ApiResponse.ok("Created", service.create(leadership));
    }

    @PutMapping("/{id}")
    public ApiResponse<Leadership> update(@PathVariable Long id, @RequestBody Leadership leadership) {
        return ApiResponse.ok("Updated", service.update(id, leadership));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.ok("Deleted", null);
    }
}
