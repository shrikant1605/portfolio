package com.shrikant.portfolio.controller;

import com.shrikant.portfolio.entity.Experience;
import com.shrikant.portfolio.entity.Leadership;
import com.shrikant.portfolio.entity.Project;
import com.shrikant.portfolio.entity.Skill;
import com.shrikant.portfolio.dto.response.ApiResponse;
import com.shrikant.portfolio.service.ExperienceService;
import com.shrikant.portfolio.service.LeadershipService;
import com.shrikant.portfolio.service.ProjectService;
import com.shrikant.portfolio.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final ProjectService projectService;
    private final ExperienceService experienceService;
    private final LeadershipService leadershipService;
    private final SkillService skillService;

    @GetMapping("/projects")
    public ApiResponse<List<Project>> getProjects() {
        return ApiResponse.ok(projectService.findAll());
    }

    @GetMapping("/experience")
    public ApiResponse<List<Experience>> getExperience() {
        return ApiResponse.ok(experienceService.findAll());
    }

    @GetMapping("/leadership")
    public ApiResponse<List<Leadership>> getLeadership() {
        return ApiResponse.ok(leadershipService.findAll());
    }

    @GetMapping("/skills")
    public ApiResponse<List<Skill>> getSkills() {
        return ApiResponse.ok(skillService.findAll());
    }
}
