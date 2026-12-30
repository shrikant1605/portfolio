package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.SiteSetting;
import com.shrikant.portfolio.repository.SiteSettingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class SiteSettingService {

    private final SiteSettingRepository repository;

    public String get(String key) {
        return repository.findById(key)
                .map(SiteSetting::getValue)
                .orElse("");
    }

    public SiteSetting set(String key, String value) {
        SiteSetting setting = repository.findById(key)
                .orElseGet(() -> { SiteSetting s = new SiteSetting(); s.setKey(key); return s; });
        setting.setValue(value);
        setting.setUpdatedAt(LocalDateTime.now());
        return repository.save(setting);
    }
}
