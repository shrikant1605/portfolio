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
@Table(name = "experiences")
@Getter
@Setter
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String company;

    private String role;

    private String period;

    @JsonIgnore
    @Column(name = "descriptions", columnDefinition = "TEXT")
    private String descriptionsRaw; // stored as newline-separated in DB

    private Integer displayOrder = 0;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

    // JSON-facing property: serializes as List<String>
    @JsonProperty("descriptions")
    public List<String> getDescriptions() {
        if (descriptionsRaw == null || descriptionsRaw.isBlank()) return Collections.emptyList();
        return Arrays.stream(descriptionsRaw.split("\n"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }

    // JSON-facing setter: accepts List<String> from frontend and stores as newline-separated
    @JsonProperty("descriptions")
    public void setDescriptions(List<String> descriptions) {
        if (descriptions == null || descriptions.isEmpty()) {
            this.descriptionsRaw = "";
        } else {
            this.descriptionsRaw = String.join("\n", descriptions);
        }
    }
}
