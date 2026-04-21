package com.portfolio.controller;

import com.portfolio.model.dto.request.InsightRequest;
import com.portfolio.model.dto.request.ProjectRequest;
import com.portfolio.model.dto.response.InsightResponse;
import com.portfolio.model.dto.response.ProjectResponse;
import com.portfolio.service.InsightService;
import com.portfolio.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final ProjectService projectService;
    private final InsightService insightService;

    // Projects
    @PostMapping("/projects")
    public ProjectResponse createProject(@Valid @RequestBody ProjectRequest request) {
        return projectService.createProject(request);
    }

    @PutMapping("/projects/{id}")
    public ProjectResponse updateProject(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        return projectService.updateProject(id, request);
    }

    @DeleteMapping("/projects/{id}")
    public void deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
    }

    // Insights
    @PostMapping("/insights")
    public InsightResponse createInsight(@Valid @RequestBody InsightRequest request) {
        return insightService.createInsight(request);
    }

    @PutMapping("/insights/{id}")
    public InsightResponse updateInsight(@PathVariable Long id, @Valid @RequestBody InsightRequest request) {
        // Implement update method in InsightService
        return insightService.updateInsight(id, request);
    }

    @DeleteMapping("/insights/{id}")
    public void deleteInsight(@PathVariable Long id) {
        insightService.deleteInsight(id);
    }
}