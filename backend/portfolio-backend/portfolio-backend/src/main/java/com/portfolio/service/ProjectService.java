package com.portfolio.service;

import com.portfolio.model.dto.request.ProjectRequest;
import com.portfolio.model.dto.response.ProjectResponse;
import com.portfolio.model.entity.Project;
import com.portfolio.model.entity.Tag;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TagRepository tagRepository;

    public Page<ProjectResponse> getAllProjects(String tag, String search, Pageable pageable) {
        return projectRepository.findAllWithFilters(tag, search, pageable)
                .map(this::toResponse);
    }

    public ProjectResponse getProjectBySlug(String slug) {
        Project project = projectRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        // Increment view count
        project.setViewCount(project.getViewCount() + 1);
        projectRepository.save(project);
        return toResponse(project);
    }

    @Transactional
    public ProjectResponse createProject(ProjectRequest request) {
        Project project = new Project();
        project.setTitle(request.getTitle());
        project.setSlug(request.getSlug() != null ? request.getSlug() : generateSlug(request.getTitle()));
        project.setDescription(request.getDescription());
        project.setContent(request.getContent());
        project.setTechStack(request.getTechStack());
        project.setGithubUrl(request.getGithubUrl());
        project.setDemoUrl(request.getDemoUrl());
        project.setImageUrl(request.getImageUrl());
        project.setFeatured(request.getFeatured() != null ? request.getFeatured() : false);
        if (request.getTagIds() != null && !request.getTagIds().isEmpty()) {
            project.setTags(tagRepository.findAllById(request.getTagIds()));
        }
        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public ProjectResponse updateProject(Long id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        project.setTitle(request.getTitle());
        project.setSlug(request.getSlug());
        project.setDescription(request.getDescription());
        project.setContent(request.getContent());
        project.setTechStack(request.getTechStack());
        project.setGithubUrl(request.getGithubUrl());
        project.setDemoUrl(request.getDemoUrl());
        project.setImageUrl(request.getImageUrl());
        project.setFeatured(request.getFeatured());
        if (request.getTagIds() != null) {
            project.setTags(tagRepository.findAllById(request.getTagIds()));
        }
        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }

    private ProjectResponse toResponse(Project project) {
        return ProjectResponse.builder()
                .id(project.getId())
                .title(project.getTitle())
                .slug(project.getSlug())
                .description(project.getDescription())
                .content(project.getContent())
                .techStack(project.getTechStack())
                .githubUrl(project.getGithubUrl())
                .demoUrl(project.getDemoUrl())
                .imageUrl(project.getImageUrl())
                .featured(project.getFeatured())
                .viewCount(project.getViewCount())
                .likeCount(project.getLikeCount())
                .tags(project.getTags().stream().map(Tag::getName).toList())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }

    private String generateSlug(String title) {
        return title.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
    }
}