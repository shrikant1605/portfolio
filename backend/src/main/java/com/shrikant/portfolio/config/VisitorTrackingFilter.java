package com.shrikant.portfolio.config;

import com.shrikant.portfolio.service.VisitorService;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class VisitorTrackingFilter implements Filter {

    private final VisitorService visitorService;

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        String path = req.getRequestURI();

        // Only track public page API calls, not admin/auth/actuator
        if (path.startsWith("/api/public") && req.getMethod().equals("GET")) {
            // Only count the root public hit once per page load (projects call)
            if (path.equals("/api/public/projects")) {
                String ua = req.getHeader("User-Agent");
                visitorService.record(path, ua);
            }
        }

        chain.doFilter(request, response);
    }
}
