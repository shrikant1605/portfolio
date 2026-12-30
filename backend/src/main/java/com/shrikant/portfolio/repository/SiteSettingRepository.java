package com.shrikant.portfolio.repository;

import com.shrikant.portfolio.entity.SiteSetting;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteSettingRepository extends JpaRepository<SiteSetting, String> {
}
