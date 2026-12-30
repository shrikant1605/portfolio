package com.shrikant.portfolio.repository;

import com.shrikant.portfolio.entity.VisitorLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface VisitorLogRepository extends JpaRepository<VisitorLog, Long> {

    long countByVisitedAtAfter(LocalDateTime since);

    @Query("SELECT CAST(v.visitedAt AS date), COUNT(v) FROM VisitorLog v WHERE v.visitedAt >= :since GROUP BY CAST(v.visitedAt AS date) ORDER BY CAST(v.visitedAt AS date)")
    List<Object[]> countByDaySince(@Param("since") LocalDateTime since);
}
