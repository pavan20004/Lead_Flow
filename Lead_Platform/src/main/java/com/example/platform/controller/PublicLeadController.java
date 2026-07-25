package com.example.platform.controller;

import com.example.platform.dto.LeadResponseDto;
import com.example.platform.dto.PublicLeadSubmissionDto;
import com.example.platform.service.LeadService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/leads")
public class PublicLeadController {

    private final LeadService leadService;

    public PublicLeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @PostMapping
    public ResponseEntity<LeadResponseDto> submitPublicLead(@Valid @RequestBody PublicLeadSubmissionDto dto) {
        LeadResponseDto created = leadService.createPublicLead(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
