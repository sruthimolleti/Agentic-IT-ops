package com.agenticitops.auth.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public Map<String, Object> home() {
        return Map.of(
                "service", "SpringBootAuth",
                "status", "running",
                "endpoints", Map.of(
                        "health", "GET /api/health",
                        "register", "POST /api/auth/register",
                        "login", "POST /api/auth/login",
                        "me", "GET /api/auth/me (requires Bearer token)"));
    }

    @GetMapping("/api/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "timestamp", Instant.now().toString());
    }
}
