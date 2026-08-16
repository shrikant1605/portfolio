package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.Project;
import com.shrikant.portfolio.exception.ResourceNotFoundException;
import com.shrikant.portfolio.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {
    private final ProjectRepository repository;

    public List<Project> findAll() {
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    public Project findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
    }

    public Project create(Project project) {
        project.setCreatedAt(LocalDateTime.now());
        project.setUpdatedAt(LocalDateTime.now());
        return repository.save(project);
    }

    public Project update(Long id, Project updated) {
        Project existing = findById(id);
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setTechStack(updated.getTechStack());
        existing.setLiveUrl(updated.getLiveUrl());
        existing.setGithubUrl(updated.getGithubUrl());
        existing.setKeyChallenge(updated.getKeyChallenge());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setUpdatedAt(LocalDateTime.now());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
