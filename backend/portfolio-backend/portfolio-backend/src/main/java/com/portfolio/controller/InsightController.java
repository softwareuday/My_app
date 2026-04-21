package com.portfolio.controller;

import com.portfolio.model.dto.response.InsightResponse;
import com.portfolio.service.InsightService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insights")
@RequiredArgsConstructor
public class InsightController {

    private final InsightService insightService;

    @GetMapping
    public Page<InsightResponse> getPublishedInsights(
            @RequestParam(required = false) String tag,
            Pageable pageable) {
        return insightService.getPublishedInsights(tag, pageable);
    }

    @GetMapping("/{slug}")
    public InsightResponse getInsightBySlug(@PathVariable String slug) {
        return insightService.getInsightBySlug(slug);
    }
}