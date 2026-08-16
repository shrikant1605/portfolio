package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.Skill;
import com.shrikant.portfolio.exception.ResourceNotFoundException;
import com.shrikant.portfolio.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService {
    private final SkillRepository repository;

    public List<Skill> findAll() {
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    public Skill findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found"));
    }

    public Skill create(Skill skill) {
        return repository.save(skill);
    }

    public Skill update(Long id, Skill updated) {
        Skill existing = findById(id);
        existing.setName(updated.getName());
        existing.setCategory(updated.getCategory());
        existing.setDisplayOrder(updated.getDisplayOrder());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
