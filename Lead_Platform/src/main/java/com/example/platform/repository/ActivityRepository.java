package com.example.platform.repository;

import com.example.platform.model.Activity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByLeadIdOrderByTimestampDesc(Long leadId);
    Page<Activity> findAllByOrderByTimestampDesc(Pageable pageable);
    List<Activity> findTop10ByOrderByTimestampDesc();
    Page<Activity> findByPerformerIdOrLeadAssignedToIdOrderByTimestampDesc(Long performerId, Long assignedToId, Pageable pageable);
    List<Activity> findTop10ByPerformerIdOrLeadAssignedToIdOrderByTimestampDesc(Long performerId, Long assignedToId);
}
