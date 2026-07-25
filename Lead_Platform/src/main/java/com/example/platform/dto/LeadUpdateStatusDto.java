package com.example.platform.dto;

import com.example.platform.model.LeadStatus;
import jakarta.validation.constraints.NotNull;

public class LeadUpdateStatusDto {

    @NotNull(message = "Status is required")
    private LeadStatus status;

    private String comment;

    public LeadUpdateStatusDto() {
    }

    public LeadUpdateStatusDto(LeadStatus status, String comment) {
        this.status = status;
        this.comment = comment;
    }

    public LeadStatus getStatus() {
        return status;
    }

    public void setStatus(LeadStatus status) {
        this.status = status;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
