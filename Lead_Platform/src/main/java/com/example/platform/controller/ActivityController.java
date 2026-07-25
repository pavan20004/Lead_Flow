package com.example.platform.controller;

import com.example.platform.dto.ActivityDto;
import com.example.platform.dto.PagedResponse;
import com.example.platform.model.User;
import com.example.platform.service.LeadService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private final LeadService leadService;

    public ActivityController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public ResponseEntity<PagedResponse<ActivityDto>> getAllActivities(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @AuthenticationPrincipal User currentUser
    ) {
        PagedResponse<ActivityDto> response = leadService.getAllActivities(page, size, currentUser);
        return ResponseEntity.ok(response);
    }
}
