package com.example.platform.service;

import com.example.platform.dto.NotificationDto;
import com.example.platform.dto.PagedResponse;
import com.example.platform.exception.ResourceNotFoundException;
import com.example.platform.model.Lead;
import com.example.platform.model.Notification;
import com.example.platform.model.Role;
import com.example.platform.model.User;
import com.example.platform.repository.NotificationRepository;
import com.example.platform.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(NotificationRepository notificationRepository, UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void notifyAdminsNewLead(Lead lead) {
        List<User> admins = userRepository.findByRole(Role.ROLE_ADMIN);
        for (User admin : admins) {
            String title = "🆕 New Lead Submitted";
            String message = lead.getContactName() + " (" + (lead.getCompany() != null ? lead.getCompany() : "Inquiry") + ") submitted a new lead inquiry.";
            Notification notification = new Notification(admin, lead, title, message, "NEW_LEAD");
            notificationRepository.save(notification);
        }
    }

    @Transactional
    public void notifyUserLeadAssigned(User targetUser, Lead lead, User assigner) {
        if (targetUser == null) return;
        String title = "📋 Lead Assigned to You";
        String assignerName = assigner != null ? assigner.getName() : "Admin";
        String message = assignerName + " assigned lead '" + lead.getTitle() + "' (" + lead.getContactName() + ") to you.";
        Notification notification = new Notification(targetUser, lead, title, message, "LEAD_ASSIGNED");
        notificationRepository.save(notification);
    }

    @Transactional(readOnly = true)
    public PagedResponse<NotificationDto> getUserNotifications(User user, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Notification> notificationPage = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId(), pageable);
        List<NotificationDto> dtoList = notificationPage.getContent().stream()
                .map(NotificationDto::fromEntity)
                .toList();
        return PagedResponse.fromPage(notificationPage, dtoList);
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(User user) {
        return notificationRepository.countByUserIdAndIsReadFalse(user.getId());
    }

    @Transactional
    public NotificationDto markAsRead(Long notificationId, User user) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id: " + notificationId));
        if (notification.getUser().getId().equals(user.getId())) {
            notification.setRead(true);
            notificationRepository.save(notification);
        }
        return NotificationDto.fromEntity(notification);
    }

    @Transactional
    public void markAllAsRead(User user) {
        notificationRepository.markAllAsReadByUserId(user.getId());
    }
}
