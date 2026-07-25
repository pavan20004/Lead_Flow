package com.example.platform.service;

import com.example.platform.dto.*;
import com.example.platform.exception.ResourceNotFoundException;
import com.example.platform.model.*;
import com.example.platform.repository.ActivityRepository;
import com.example.platform.repository.LeadRepository;
import com.example.platform.repository.NoteRepository;
import com.example.platform.repository.UserRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class LeadService {

    private final LeadRepository leadRepository;
    private final UserRepository userRepository;
    private final NoteRepository noteRepository;
    private final ActivityRepository activityRepository;
    private final NotificationService notificationService;

    public LeadService(LeadRepository leadRepository, UserRepository userRepository,
                       NoteRepository noteRepository, ActivityRepository activityRepository,
                       NotificationService notificationService) {
        this.leadRepository = leadRepository;
        this.userRepository = userRepository;
        this.noteRepository = noteRepository;
        this.activityRepository = activityRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public LeadResponseDto createPublicLead(PublicLeadSubmissionDto dto) {
        Lead lead = new Lead();
        lead.setTitle(dto.getTitle());
        lead.setContactName(dto.getContactName());
        lead.setContactEmail(dto.getContactEmail());
        lead.setContactPhone(dto.getContactPhone());
        lead.setCompany(dto.getCompany());
        lead.setEstimatedValue(dto.getEstimatedValue());
        lead.setSource(dto.getSource() != null ? dto.getSource() : "Public Form");
        lead.setStatus(LeadStatus.NEW);

        Lead savedLead = leadRepository.save(lead);

        Activity activity = new Activity(savedLead, null, "LEAD_CREATED", "Lead submitted via public capture form");
        activityRepository.save(activity);
        savedLead.getActivities().add(activity);

        if (dto.getInitialNote() != null && !dto.getInitialNote().trim().isEmpty()) {
            Activity noteActivity = new Activity(savedLead, null, "NOTE_ADDED", "Public Submission Note: " + dto.getInitialNote());
            activityRepository.save(noteActivity);
            savedLead.getActivities().add(noteActivity);
        }

        // Notify Admins of incoming new lead
        notificationService.notifyAdminsNewLead(savedLead);

        return LeadResponseDto.fromEntity(savedLead);
    }

    @Transactional
    public LeadResponseDto createLead(LeadCreateDto dto, User currentUser) {
        Lead lead = new Lead();
        lead.setTitle(dto.getTitle());
        lead.setContactName(dto.getContactName());
        lead.setContactEmail(dto.getContactEmail());
        lead.setContactPhone(dto.getContactPhone());
        lead.setCompany(dto.getCompany());
        lead.setEstimatedValue(dto.getEstimatedValue());
        lead.setSource(dto.getSource() != null ? dto.getSource() : "Internal");
        lead.setStatus(dto.getStatus() != null ? dto.getStatus() : LeadStatus.NEW);

        if (dto.getAssignedToUserId() != null) {
            User assignedUser = userRepository.findById(dto.getAssignedToUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assigned user not found with id: " + dto.getAssignedToUserId()));
            lead.setAssignedTo(assignedUser);
        }

        Lead savedLead = leadRepository.save(lead);

        Activity activity = new Activity(savedLead, currentUser, "LEAD_CREATED", "Lead created manually by " + currentUser.getName());
        activityRepository.save(activity);
        savedLead.getActivities().add(activity);

        // Notify Admins of new lead creation
        notificationService.notifyAdminsNewLead(savedLead);

        // Notify member if lead is assigned to them on creation
        if (savedLead.getAssignedTo() != null) {
            notificationService.notifyUserLeadAssigned(savedLead.getAssignedTo(), savedLead, currentUser);
        }

        return LeadResponseDto.fromEntity(savedLead);
    }

    @Transactional(readOnly = true)
    public PagedResponse<LeadResponseDto> getLeads(LeadStatus status, Long assignedToId, String search,
                                                    int page, int size, String sortBy, String sortDir,
                                                    User currentUser) {
        Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        final Long finalAssignedToId = (currentUser != null && currentUser.getRole() == Role.ROLE_MEMBER)
                ? currentUser.getId()
                : assignedToId;

        Specification<Lead> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }

            if (finalAssignedToId != null) {
                predicates.add(cb.equal(root.get("assignedTo").get("id"), finalAssignedToId));
            }

            if (search != null && !search.trim().isEmpty()) {
                String pattern = "%" + search.trim().toLowerCase() + "%";
                Predicate titlePredicate = cb.like(cb.lower(root.get("title")), pattern);
                Predicate namePredicate = cb.like(cb.lower(root.get("contactName")), pattern);
                Predicate emailPredicate = cb.like(cb.lower(root.get("contactEmail")), pattern);
                Predicate companyPredicate = cb.like(cb.lower(root.get("company")), pattern);
                predicates.add(cb.or(titlePredicate, namePredicate, emailPredicate, companyPredicate));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<Lead> leadPage = leadRepository.findAll(spec, pageable);
        List<LeadResponseDto> dtoList = leadPage.getContent().stream()
                .map(LeadResponseDto::fromEntity)
                .toList();

        return PagedResponse.fromPage(leadPage, dtoList);
    }

    @Transactional(readOnly = true)
    public LeadResponseDto getLeadById(Long id, User currentUser) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));

        // Security Enforcement: Members can access unassigned leads or leads assigned to them
        if (currentUser != null && currentUser.getRole() == Role.ROLE_MEMBER) {
            if (lead.getAssignedTo() != null && !lead.getAssignedTo().getId().equals(currentUser.getId())) {
                throw new AccessDeniedException("You do not have permission to access another member's lead.");
            }
        }

        return LeadResponseDto.fromEntity(lead);
    }

    @Transactional
    public LeadResponseDto updateStatus(Long id, LeadStatus newStatus, String comment, User currentUser) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));

        if (currentUser == null) {
            throw new AccessDeniedException("User must be authenticated.");
        }

        // Authorization Enforcement:
        // ADMIN can change status of any lead.
        // MEMBER can change status ONLY if the lead is currently assigned to that Member.
        // Unassigned leads (assignedTo == null) or leads assigned to another member CANNOT be updated by a MEMBER.
        if (currentUser.getRole() == Role.ROLE_MEMBER) {
            if (lead.getAssignedTo() == null || !lead.getAssignedTo().getId().equals(currentUser.getId())) {
                throw new AccessDeniedException("You do not have permission to update status for this lead.");
            }
        }

        LeadStatus oldStatus = lead.getStatus();
        if (oldStatus != newStatus) {
            // Enforce role-based status transition rules for MEMBER users
            if (currentUser.getRole() == Role.ROLE_MEMBER) {
                if (oldStatus == LeadStatus.WON || oldStatus == LeadStatus.LOST) {
                    throw new IllegalArgumentException("WON and LOST are final statuses for Members and cannot be updated.");
                }

                boolean validTransition = false;
                if (oldStatus == LeadStatus.NEW) {
                    validTransition = (newStatus == LeadStatus.CONTACTED || newStatus == LeadStatus.LOST);
                } else if (oldStatus == LeadStatus.CONTACTED) {
                    validTransition = (newStatus == LeadStatus.QUALIFIED || newStatus == LeadStatus.LOST);
                } else if (oldStatus == LeadStatus.QUALIFIED) {
                    validTransition = (newStatus == LeadStatus.WON || newStatus == LeadStatus.LOST);
                }

                if (!validTransition) {
                    throw new IllegalArgumentException("Invalid status transition for Member from " + oldStatus + " to " + newStatus);
                }
            }

            lead.setStatus(newStatus);
            String details = currentUser.getName() + " changed lead status from " + oldStatus + " to " + newStatus;
            if (comment != null && !comment.trim().isEmpty()) {
                details += " (" + comment.trim() + ")";
            }

            Activity activity = new Activity(lead, currentUser, "STATUS_CHANGED", details);
            activityRepository.save(activity);
            lead.getActivities().add(0, activity);
            leadRepository.save(lead);
        }

        return LeadResponseDto.fromEntity(lead);
    }

    @Transactional
    public LeadResponseDto assignLead(Long id, Long assignedToUserId, User currentUser) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));

        User targetUser = userRepository.findById(assignedToUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + assignedToUserId));

        User previousAssignee = lead.getAssignedTo();
        lead.setAssignedTo(targetUser);

        String previousName = previousAssignee != null ? previousAssignee.getName() : "Unassigned";
        String details = currentUser.getName() + " assigned lead from " + previousName + " to " + targetUser.getName();

        Activity activity = new Activity(lead, currentUser, "LEAD_ASSIGNED", details);
        activityRepository.save(activity);
        lead.getActivities().add(0, activity);

        Lead savedLead = leadRepository.save(lead);

        // Notify assigned member of the newly assigned lead
        notificationService.notifyUserLeadAssigned(targetUser, savedLead, currentUser);

        return LeadResponseDto.fromEntity(savedLead);
    }

    @Transactional
    public LeadResponseDto addNote(Long id, String content, User currentUser) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));

        // Security Enforcement: Members can add notes to unassigned leads or leads assigned to them
        if (currentUser != null && currentUser.getRole() == Role.ROLE_MEMBER) {
            if (lead.getAssignedTo() != null && !lead.getAssignedTo().getId().equals(currentUser.getId())) {
                throw new AccessDeniedException("You do not have permission to add notes to another member's lead.");
            }
        }

        Note note = new Note(lead, currentUser, content);
        noteRepository.save(note);
        lead.getNotes().add(0, note);

        String snippet = content.length() > 50 ? content.substring(0, 47) + "..." : content;
        Activity activity = new Activity(lead, currentUser, "NOTE_ADDED", currentUser.getName() + " added note: \"" + snippet + "\"");
        activityRepository.save(activity);
        lead.getActivities().add(0, activity);

        Lead savedLead = leadRepository.save(lead);
        return LeadResponseDto.fromEntity(savedLead);
    }

    @Transactional(readOnly = true)
    public DashboardStatsDto getDashboardStats(User currentUser) {
        if (currentUser != null && currentUser.getRole() == Role.ROLE_MEMBER) {
            Long memberId = currentUser.getId();
            long total = leadRepository.countByAssignedToId(memberId);
            long newCount = leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.NEW);
            long contactedCount = leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.CONTACTED)
                    + leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.IN_PROGRESS);
            long qualifiedCount = leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.QUALIFIED);
            long wonCount = leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.WON)
                    + leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.CONVERTED);
            long lostCount = leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.LOST)
                    + leadRepository.countByAssignedToIdAndStatus(memberId, LeadStatus.UNQUALIFIED);

            List<LeadResponseDto> recentLeads = leadRepository.findTop5ByAssignedToIdOrderByCreatedAtDesc(memberId).stream()
                    .map(LeadResponseDto::fromEntity)
                    .toList();

            List<ActivityDto> recentActivities = activityRepository
                    .findTop10ByPerformerIdOrLeadAssignedToIdOrderByTimestampDesc(memberId, memberId).stream()
                    .map(ActivityDto::fromEntity)
                    .toList();

            return new DashboardStatsDto(total, newCount, contactedCount, qualifiedCount, wonCount, lostCount, recentLeads, recentActivities);
        }

        // Global stats for ADMIN
        long total = leadRepository.count();
        long newCount = leadRepository.countByStatus(LeadStatus.NEW);
        long contactedCount = leadRepository.countByStatus(LeadStatus.CONTACTED) + leadRepository.countByStatus(LeadStatus.IN_PROGRESS);
        long qualifiedCount = leadRepository.countByStatus(LeadStatus.QUALIFIED);
        long wonCount = leadRepository.countByStatus(LeadStatus.WON) + leadRepository.countByStatus(LeadStatus.CONVERTED);
        long lostCount = leadRepository.countByStatus(LeadStatus.LOST) + leadRepository.countByStatus(LeadStatus.UNQUALIFIED);

        List<LeadResponseDto> recentLeads = leadRepository.findTop5ByOrderByCreatedAtDesc().stream()
                .map(LeadResponseDto::fromEntity)
                .toList();

        List<ActivityDto> recentActivities = activityRepository.findTop10ByOrderByTimestampDesc().stream()
                .map(ActivityDto::fromEntity)
                .toList();

        return new DashboardStatsDto(total, newCount, contactedCount, qualifiedCount, wonCount, lostCount, recentLeads, recentActivities);
    }

    @Transactional(readOnly = true)
    public PagedResponse<ActivityDto> getAllActivities(int page, int size, User currentUser) {
        Pageable pageable = PageRequest.of(page, size);

        if (currentUser != null && currentUser.getRole() == Role.ROLE_MEMBER) {
            Page<Activity> memberActivityPage = activityRepository
                    .findByPerformerIdOrLeadAssignedToIdOrderByTimestampDesc(currentUser.getId(), currentUser.getId(), pageable);
            List<ActivityDto> dtoList = memberActivityPage.getContent().stream()
                    .map(ActivityDto::fromEntity)
                    .toList();
            return PagedResponse.fromPage(memberActivityPage, dtoList);
        }

        Page<Activity> activityPage = activityRepository.findAllByOrderByTimestampDesc(pageable);
        List<ActivityDto> dtoList = activityPage.getContent().stream()
                .map(ActivityDto::fromEntity)
                .toList();
        return PagedResponse.fromPage(activityPage, dtoList);
    }

    @Transactional
    public void deleteLead(Long id, User currentUser) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id: " + id));
        leadRepository.delete(lead);
    }
}
