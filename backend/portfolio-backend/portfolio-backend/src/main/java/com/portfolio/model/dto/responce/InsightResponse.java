package com.portfolio.model.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class InsightResponse {
    private Long id;
    private String title;
    private String slug;
    private String excerpt;
    private String contentHtml;
    private String featuredImage;
    private Integer likesCount;
    private Integer savesCount;
    private Integer viewCount;
    private String authorName;
    private Boolean isPublished;
    private LocalDateTime publishedAt;
    private List<String> tags;
    private LocalDateTime createdAt;
}