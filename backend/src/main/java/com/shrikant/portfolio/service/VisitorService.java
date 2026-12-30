package com.shrikant.portfolio.service;

import com.shrikant.portfolio.entity.VisitorLog;
import com.shrikant.portfolio.repository.VisitorLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class VisitorService {

    private final VisitorLogRepository repository;

    public void record(String path, String userAgent) {
        VisitorLog log = new VisitorLog();
        log.setPath(path);
        log.setUserAgent(userAgent != null && userAgent.length() > 500
                ? userAgent.substring(0, 500) : userAgent);
        repository.save(log);
    }

    public Map<String, Object> getStats() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime startOfToday = now.toLocalDate().atStartOfDay();
        LocalDateTime startOfWeek = now.minusDays(6).toLocalDate().atStartOfDay();
        LocalDateTime startOfMonth = now.minusDays(29).toLocalDate().atStartOfDay();
        LocalDateTime startOfAllTime = LocalDateTime.of(2020, 1, 1, 0, 0);

        long today = repository.countByVisitedAtAfter(startOfToday);
        long thisWeek = repository.countByVisitedAtAfter(startOfWeek);
        long thisMonth = repository.countByVisitedAtAfter(startOfMonth);
        long allTime = repository.countByVisitedAtAfter(startOfAllTime);

        // Last 7 days chart data
        List<Object[]> raw = repository.countByDaySince(startOfWeek);
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("MMM d");

        // Build a full 7-day map (fill zeros for missing days)
        LinkedHashMap<String, Long> dailyMap = new LinkedHashMap<>();
        for (int i = 6; i >= 0; i--) {
            String label = now.minusDays(i).toLocalDate().format(fmt);
            dailyMap.put(label, 0L);
        }
        for (Object[] row : raw) {
            // row[0] is java.sql.Date or LocalDate
            LocalDate date = (row[0] instanceof java.sql.Date)
                    ? ((java.sql.Date) row[0]).toLocalDate()
                    : (LocalDate) row[0];
            String label = date.format(fmt);
            if (dailyMap.containsKey(label)) {
                dailyMap.put(label, ((Number) row[1]).longValue());
            }
        }

        List<Map<String, Object>> chart = new ArrayList<>();
        dailyMap.forEach((day, count) -> {
            Map<String, Object> point = new LinkedHashMap<>();
            point.put("day", day);
            point.put("visits", count);
            chart.add(point);
        });

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("today", today);
        stats.put("thisWeek", thisWeek);
        stats.put("thisMonth", thisMonth);
        stats.put("allTime", allTime);
        stats.put("chart", chart);
        return stats;
    }
}
