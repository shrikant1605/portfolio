package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.Leadership;
import com.shrikant.portfolio.exception.ResourceNotFoundException;
import com.shrikant.portfolio.repository.LeadershipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LeadershipService {
    private final LeadershipRepository repository;

    public List<Leadership> findAll() {
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    public Leadership findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leadership not found"));
    }

    public Leadership create(Leadership leadership) {
        leadership.setCreatedAt(LocalDateTime.now());
        leadership.setUpdatedAt(LocalDateTime.now());
        return repository.save(leadership);
    }

    public Leadership update(Long id, Leadership updated) {
        Leadership existing = findById(id);
        existing.setOrganization(updated.getOrganization());
        existing.setRole(updated.getRole());
        existing.setPeriod(updated.getPeriod());
        existing.setDescription(updated.getDescription());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setUpdatedAt(LocalDateTime.now());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
