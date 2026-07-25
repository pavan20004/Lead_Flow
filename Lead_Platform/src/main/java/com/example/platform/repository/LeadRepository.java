package com.example.platform.repository;

import com.example.platform.model.Lead;
import com.example.platform.model.LeadStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.List;

public interface LeadRepository extends JpaRepository<Lead, Long>, JpaSpecificationExecutor<Lead> {
    long countByStatus(LeadStatus status);
    long countByAssignedToId(Long userId);
    long countByAssignedToIdAndStatus(Long userId, LeadStatus status);
    List<Lead> findTop5ByOrderByCreatedAtDesc();
    List<Lead> findTop5ByAssignedToIdOrderByCreatedAtDesc(Long userId);
}
