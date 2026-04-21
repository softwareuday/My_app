package com.portfolio.service;

import com.portfolio.model.entity.PageView;
import com.portfolio.model.entity.ProjectView;
import com.portfolio.repository.PageViewRepository;
import com.portfolio.repository.ProjectViewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final PageViewRepository pageViewRepository;
    private final ProjectViewRepository projectViewRepository;

    public void trackPageView(String pageUrl, String visitorId, String userAgent, String ip) {
        PageView view = new PageView();
        view.setPageUrl(pageUrl);
        view.setVisitorId(visitorId);
        view.setUserAgent(userAgent);
        view.setIpAddress(ip);
        pageViewRepository.save(view);
    }

    public void trackProjectView(Long projectId, String visitorId) {
        ProjectView view = new ProjectView();
        view.setProjectId(projectId);
        view.setVisitorId(visitorId);
        projectViewRepository.save(view);
    }
}