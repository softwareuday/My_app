package com.portfolio.controller;

import com.portfolio.model.dto.response.ProjectResponse;
import com.portfolio.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @GetMapping
    public Page<ProjectResponse> getAllProjects(
            @RequestParam(required = false) String tag,
            @RequestParam(required = false) String search,
            Pageable pageable) {
        return projectService.getAllProjects(tag, search, pageable);
    }

    @GetMapping("/{slug}")
    public ProjectResponse getProjectBySlug(@PathVariable String slug) {
        return projectService.getProjectBySlug(slug);
    }
}