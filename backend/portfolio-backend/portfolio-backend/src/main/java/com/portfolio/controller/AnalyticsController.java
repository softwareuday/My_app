package com.portfolio.controller;

import com.portfolio.service.AnalyticsService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @PostMapping("/pageview")
    public void trackPageView(@RequestParam String pageUrl,
                              @RequestHeader(value = "X-Visitor-Id", required = false) String visitorId,
                              HttpServletRequest request) {
        String userAgent = request.getHeader("User-Agent");
        String ip = request.getRemoteAddr();
        analyticsService.trackPageView(pageUrl, visitorId, userAgent, ip);
    }
}