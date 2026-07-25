package com.example.platform.controller;

import com.example.platform.dto.*;
import com.example.platform.model.LeadStatus;
import com.example.platform.model.User;
import com.example.platform.service.LeadService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

    private final LeadService leadService;

    public LeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public ResponseEntity<PagedResponse<LeadResponseDto>> getLeads(
            @RequestParam(required = false) LeadStatus status,
            @RequestParam(required = false) Long assignedTo,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "updatedAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @AuthenticationPrincipal User currentUser
    ) {
        PagedResponse<LeadResponseDto> response = leadService.getLeads(status, assignedTo, search, page, size, sortBy, sortDir, currentUser);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeadResponseDto> getLeadById(
            @PathVariable Long id,
            @AuthenticationPrincipal User currentUser
    ) {
        LeadResponseDto lead = leadService.getLeadById(id, currentUser);
        return ResponseEntity.ok(lead);
    }

    @PostMapping
    public ResponseEntity<LeadResponseDto> createLead(
            @Valid @RequestBody LeadCreateDto dto,
            @AuthenticationPrincipal User currentUser
    ) {
        LeadResponseDto created = leadService.createLead(dto, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<LeadResponseDto> updateLeadStatus(
            @PathVariable Long id,
            @Valid @RequestBody LeadUpdateStatusDto dto,
            @AuthenticationPrincipal User currentUser
    ) {
        LeadResponseDto updated = leadService.updateStatus(id, dto.getStatus(), dto.getComment(), currentUser);
        return ResponseEntity.ok(updated);
    }

    @PatchMapping("/{id}/assign")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<LeadResponseDto> assignLead(
            @PathVariable Long id,
            @Valid @RequestBody LeadAssignDto dto,
            @AuthenticationPrincipal User currentUser
    ) {
        LeadResponseDto updated = leadService.assignLead(id, dto.getAssignedToUserId(), currentUser);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/notes")
    public ResponseEntity<LeadResponseDto> addNote(
            @PathVariable Long id,
            @Valid @RequestBody NoteDto dto,
            @AuthenticationPrincipal User currentUser
    ) {
        LeadResponseDto updated = leadService.addNote(id, dto.getContent(), currentUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteLead(
            @PathVariable Long id,
            @AuthenticationPrincipal User currentUser
    ) {
        leadService.deleteLead(id, currentUser);
        return ResponseEntity.noContent().build();
    }
}
