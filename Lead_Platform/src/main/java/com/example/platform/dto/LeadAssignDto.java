package com.example.platform.dto;

import jakarta.validation.constraints.NotNull;

public class LeadAssignDto {

    @NotNull(message = "Assigned user ID is required")
    private Long assignedToUserId;

    public LeadAssignDto() {
    }

    public LeadAssignDto(Long assignedToUserId) {
        this.assignedToUserId = assignedToUserId;
    }

    public Long getAssignedToUserId() {
        return assignedToUserId;
    }

    public void setAssignedToUserId(Long assignedToUserId) {
        this.assignedToUserId = assignedToUserId;
    }
}
