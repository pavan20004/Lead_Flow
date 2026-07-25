package com.example.platform.dto;

import java.util.List;

public class DashboardStatsDto {
    private long totalLeads;
    private long newLeads;
    private long contactedLeads;
    private long qualifiedLeads;
    private long wonLeads;
    private long lostLeads;
    private List<LeadResponseDto> recentLeads;
    private List<ActivityDto> recentActivities;

    public DashboardStatsDto() {
    }

    public DashboardStatsDto(long totalLeads, long newLeads, long contactedLeads, long qualifiedLeads,
                             long wonLeads, long lostLeads, List<LeadResponseDto> recentLeads,
                             List<ActivityDto> recentActivities) {
        this.totalLeads = totalLeads;
        this.newLeads = newLeads;
        this.contactedLeads = contactedLeads;
        this.qualifiedLeads = qualifiedLeads;
        this.wonLeads = wonLeads;
        this.lostLeads = lostLeads;
        this.recentLeads = recentLeads;
        this.recentActivities = recentActivities;
    }

    public long getTotalLeads() {
        return totalLeads;
    }

    public void setTotalLeads(long totalLeads) {
        this.totalLeads = totalLeads;
    }

    public long getNewLeads() {
        return newLeads;
    }

    public void setNewLeads(long newLeads) {
        this.newLeads = newLeads;
    }

    public long getContactedLeads() {
        return contactedLeads;
    }

    public void setContactedLeads(long contactedLeads) {
        this.contactedLeads = contactedLeads;
    }

    public long getQualifiedLeads() {
        return qualifiedLeads;
    }

    public void setQualifiedLeads(long qualifiedLeads) {
        this.qualifiedLeads = qualifiedLeads;
    }

    public long getWonLeads() {
        return wonLeads;
    }

    public void setWonLeads(long wonLeads) {
        this.wonLeads = wonLeads;
    }

    public long getLostLeads() {
        return lostLeads;
    }

    public void setLostLeads(long lostLeads) {
        this.lostLeads = lostLeads;
    }

    public List<LeadResponseDto> getRecentLeads() {
        return recentLeads;
    }

    public void setRecentLeads(List<LeadResponseDto> recentLeads) {
        this.recentLeads = recentLeads;
    }

    public List<ActivityDto> getRecentActivities() {
        return recentActivities;
    }

    public void setRecentActivities(List<ActivityDto> recentActivities) {
        this.recentActivities = recentActivities;
    }
}
