package com.example.platform.controller;

import com.example.platform.dto.DashboardStatsDto;
import com.example.platform.model.User;
import com.example.platform.service.LeadService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final LeadService leadService;

    public DashboardController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDto> getDashboardStats(@AuthenticationPrincipal User currentUser) {
        DashboardStatsDto stats = leadService.getDashboardStats(currentUser);
        return ResponseEntity.ok(stats);
    }
}
