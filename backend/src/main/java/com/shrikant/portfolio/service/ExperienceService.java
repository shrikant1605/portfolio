package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.Experience;
import com.shrikant.portfolio.exception.ResourceNotFoundException;
import com.shrikant.portfolio.repository.ExperienceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExperienceService {
    private final ExperienceRepository repository;

    public List<Experience> findAll() {
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    public Experience findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found"));
    }

    public Experience create(Experience experience) {
        experience.setCreatedAt(LocalDateTime.now());
        experience.setUpdatedAt(LocalDateTime.now());
        return repository.save(experience);
    }

    public Experience update(Long id, Experience updated) {
        Experience existing = findById(id);
        existing.setCompany(updated.getCompany());
        existing.setRole(updated.getRole());
        existing.setPeriod(updated.getPeriod());
        existing.setDescriptions(updated.getDescriptions()); // List<String> via JSON setter
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setUpdatedAt(LocalDateTime.now());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
