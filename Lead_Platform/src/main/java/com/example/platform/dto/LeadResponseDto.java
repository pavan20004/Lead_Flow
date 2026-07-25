package com.example.platform.dto;

import com.example.platform.model.Lead;
import com.example.platform.model.LeadStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class LeadResponseDto {
    private Long id;
    private String title;
    private String contactName;
    private String contactEmail;
    private String contactPhone;
    private String company;
    private BigDecimal estimatedValue;
    private String source;
    private LeadStatus status;
    private UserDto assignedTo;
    private List<NoteDto> notes = new ArrayList<>();
    private List<ActivityDto> activities = new ArrayList<>();
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public LeadResponseDto() {
    }

    public static LeadResponseDto fromEntity(Lead lead) {
        if (lead == null) return null;
        LeadResponseDto dto = new LeadResponseDto();
        dto.setId(lead.getId());
        dto.setTitle(lead.getTitle());
        dto.setContactName(lead.getContactName());
        dto.setContactEmail(lead.getContactEmail());
        dto.setContactPhone(lead.getContactPhone());
        dto.setCompany(lead.getCompany());
        dto.setEstimatedValue(lead.getEstimatedValue());
        dto.setSource(lead.getSource());
        dto.setStatus(lead.getStatus());
        dto.setAssignedTo(UserDto.fromEntity(lead.getAssignedTo()));
        dto.setCreatedAt(lead.getCreatedAt());
        dto.setUpdatedAt(lead.getUpdatedAt());

        if (lead.getNotes() != null) {
            dto.setNotes(lead.getNotes().stream().map(NoteDto::fromEntity).toList());
        }

        if (lead.getActivities() != null) {
            dto.setActivities(lead.getActivities().stream().map(ActivityDto::fromEntity).toList());
        }

        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContactName() {
        return contactName;
    }

    public void setContactName(String contactName) {
        this.contactName = contactName;
    }

    public String getContactEmail() {
        return contactEmail;
    }

    public void setContactEmail(String contactEmail) {
        this.contactEmail = contactEmail;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public BigDecimal getEstimatedValue() {
        return estimatedValue;
    }

    public void setEstimatedValue(BigDecimal estimatedValue) {
        this.estimatedValue = estimatedValue;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public LeadStatus getStatus() {
        return status;
    }

    public void setStatus(LeadStatus status) {
        this.status = status;
    }

    public UserDto getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(UserDto assignedTo) {
        this.assignedTo = assignedTo;
    }

    public List<NoteDto> getNotes() {
        return notes;
    }

    public void setNotes(List<NoteDto> notes) {
        this.notes = notes;
    }

    public List<ActivityDto> getActivities() {
        return activities;
    }

    public void setActivities(List<ActivityDto> activities) {
        this.activities = activities;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
