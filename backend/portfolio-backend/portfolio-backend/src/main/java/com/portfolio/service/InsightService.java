package com.portfolio.service;

import com.portfolio.model.dto.request.InsightRequest;
import com.portfolio.model.dto.response.InsightResponse;
import com.portfolio.model.entity.Insight;
import com.portfolio.model.entity.Tag;
import com.portfolio.repository.InsightRepository;
import com.portfolio.repository.TagRepository;
import com.portfolio.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class InsightService {

    private final InsightRepository insightRepository;
    private final TagRepository tagRepository;
    private final UserRepository userRepository;

    public Page<InsightResponse> getPublishedInsights(String tag, Pageable pageable) {
        return insightRepository.findPublishedWithFilters(tag, pageable)
                .map(this::toResponse);
    }

    public InsightResponse getInsightBySlug(String slug) {
        Insight insight = insightRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Insight not found"));
        insight.setViewCount(insight.getViewCount() + 1);
        insightRepository.save(insight);
        return toResponse(insight);
    }

    @Transactional
    public InsightResponse createInsight(InsightRequest request) {
        Insight insight = new Insight();
        insight.setTitle(request.getTitle());
        insight.setSlug(request.getSlug() != null ? request.getSlug() : generateSlug(request.getTitle()));
        insight.setExcerpt(request.getExcerpt());
        insight.setContentMarkdown(request.getContentMarkdown());
        insight.setContentHtml(convertMarkdownToHtml(request.getContentMarkdown()));
        insight.setFeaturedImage(request.getFeaturedImage());
        insight.setIsPublished(request.getIsPublished() != null ? request.getIsPublished() : false);
        if (Boolean.TRUE.equals(insight.getIsPublished())) {
            insight.setPublishedAt(LocalDateTime.now());
        }
        // Default author (admin user with id=1 – ensure it exists)
        insight.setAuthor(userRepository.findById(1L).orElse(null));
        if (request.getTagIds() != null && !request.getTagIds().isEmpty()) {
            insight.setTags(tagRepository.findAllById(request.getTagIds()));
        }
        return toResponse(insightRepository.save(insight));
    }

    @Transactional
    public InsightResponse updateInsight(Long id, InsightRequest request) {
        Insight insight = insightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Insight not found with id: " + id));
        insight.setTitle(request.getTitle());
        if (request.getSlug() != null) {
            insight.setSlug(request.getSlug());
        }
        insight.setExcerpt(request.getExcerpt());
        insight.setContentMarkdown(request.getContentMarkdown());
        insight.setContentHtml(convertMarkdownToHtml(request.getContentMarkdown()));
        insight.setFeaturedImage(request.getFeaturedImage());
        insight.setIsPublished(request.getIsPublished() != null ? request.getIsPublished() : insight.getIsPublished());
        if (Boolean.TRUE.equals(insight.getIsPublished()) && insight.getPublishedAt() == null) {
            insight.setPublishedAt(LocalDateTime.now());
        }
        if (request.getTagIds() != null) {
            insight.setTags(tagRepository.findAllById(request.getTagIds()));
        }
        return toResponse(insightRepository.save(insight));
    }

    @Transactional
    public void deleteInsight(Long id) {
        if (!insightRepository.existsById(id)) {
            throw new RuntimeException("Insight not found with id: " + id);
        }
        insightRepository.deleteById(id);
    }

    private InsightResponse toResponse(Insight insight) {
        return InsightResponse.builder()
                .id(insight.getId())
                .title(insight.getTitle())
                .slug(insight.getSlug())
                .excerpt(insight.getExcerpt())
                .contentHtml(insight.getContentHtml())
                .featuredImage(insight.getFeaturedImage())
                .likesCount(insight.getLikesCount())
                .savesCount(insight.getSavesCount())
                .viewCount(insight.getViewCount())
                .authorName(insight.getAuthor() != null ? insight.getAuthor().getFullName() : "Admin")
                .isPublished(insight.getIsPublished())
                .publishedAt(insight.getPublishedAt())
                .tags(insight.getTags().stream().map(Tag::getName).toList())
                .createdAt(insight.getCreatedAt())
                .build();
    }

    private String convertMarkdownToHtml(String markdown) {
        // You can integrate a real markdown processor later
        return markdown;
    }

    private String generateSlug(String title) {
        return title.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
    }
}