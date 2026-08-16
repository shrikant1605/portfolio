package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.entity.Skill;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/skills")
@RequiredArgsConstructor
public class AdminSkillController {

    private final SkillService service;

    @GetMapping
    public ApiResponse<List<Skill>> getAll() {
        return ApiResponse.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Skill> getById(@PathVariable Long id) {
        return ApiResponse.ok(service.findById(id));
    }

    @PostMapping
    public ApiResponse<Skill> create(@RequestBody Skill skill) {
        return ApiResponse.ok("Created", service.create(skill));
    }

    @PutMapping("/{id}")
    public ApiResponse<Skill> update(@PathVariable Long id, @RequestBody Skill skill) {
        return ApiResponse.ok("Updated", service.update(id, skill));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.ok("Deleted", null);
    }
}
