package com.portfolio.model.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.List;

@Data
public class ProjectRequest {
    @NotBlank
    private String title;
    private String slug; // auto-generated if null
    private String description;
    private String content;
    private List<String> techStack;
    private String githubUrl;
    private String demoUrl;
    private String imageUrl;
    private Boolean featured;
    private List<Integer> tagIds;
}