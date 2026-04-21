package com.portfolio.model.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.List;

@Data
public class InsightRequest {
    @NotBlank
    private String title;
    private String slug;
    private String excerpt;
    @NotBlank
    private String contentMarkdown;
    private String featuredImage;
    private Boolean isPublished;
    private List<Integer> tagIds;
}