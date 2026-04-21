package com.portfolio.model.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class ProjectResponse {
    private Long id;
    private String title;
    private String slug;
    private String description;
    private String content;
    private List<String> techStack;
    private String githubUrl;
    private String demoUrl;
    private String imageUrl;
    private Boolean featured;
    private Long viewCount;
    private Integer likeCount;
    private List<String> tags;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}