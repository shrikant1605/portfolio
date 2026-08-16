package com.shrikant.portfolio.repository;

import com.shrikant.portfolio.entity.Leadership;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadershipRepository extends JpaRepository<Leadership, Long> {
    List<Leadership> findAllByOrderByDisplayOrderAsc();
}
