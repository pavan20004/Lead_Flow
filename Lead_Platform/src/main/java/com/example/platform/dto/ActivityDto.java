package com.example.platform.dto;

import com.example.platform.model.Activity;
import java.time.LocalDateTime;

public class ActivityDto {
    private Long id;
    private Long leadId;
    private UserDto performer;
    private String action;
    private String details;
    private LocalDateTime timestamp;

    public ActivityDto() {
    }

    public ActivityDto(Long id, Long leadId, UserDto performer, String action, String details, LocalDateTime timestamp) {
        this.id = id;
        this.leadId = leadId;
        this.performer = performer;
        this.action = action;
        this.details = details;
        this.timestamp = timestamp;
    }

    public static ActivityDto fromEntity(Activity activity) {
        if (activity == null) return null;
        return new ActivityDto(
                activity.getId(),
                activity.getLead() != null ? activity.getLead().getId() : null,
                UserDto.fromEntity(activity.getPerformer()),
                activity.getAction(),
                activity.getDetails(),
                activity.getTimestamp()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getLeadId() {
        return leadId;
    }

    public void setLeadId(Long leadId) {
        this.leadId = leadId;
    }

    public UserDto getPerformer() {
        return performer;
    }

    public void setPerformer(UserDto performer) {
        this.performer = performer;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
