package com.shrikant.portfolio.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Entity
@Table(name = "projects")
@Getter
@Setter
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @JsonIgnore
    @Column(name = "tech_stack")
    private String techStackRaw; // stored as comma-separated in DB

    private String liveUrl;

    private String githubUrl;

    @Column(columnDefinition = "TEXT")
    private String keyChallenge;

    private Integer displayOrder = 0;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

    // JSON-facing property: serializes as List<String>
    @JsonProperty("techStack")
    public List<String> getTechStack() {
        if (techStackRaw == null || techStackRaw.isBlank()) return Collections.emptyList();
        return Arrays.stream(techStackRaw.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }

    // JSON-facing setter: accepts List<String> from frontend and stores as comma-separated
    @JsonProperty("techStack")
    public void setTechStack(List<String> techStack) {
        if (techStack == null || techStack.isEmpty()) {
            this.techStackRaw = "";
        } else {
            this.techStackRaw = String.join(",", techStack);
        }
    }
}
