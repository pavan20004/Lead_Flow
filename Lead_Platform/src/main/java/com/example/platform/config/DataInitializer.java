package com.example.platform.config;

import com.example.platform.model.*;
import com.example.platform.repository.ActivityRepository;
import com.example.platform.repository.LeadRepository;
import com.example.platform.repository.NoteRepository;
import com.example.platform.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final LeadRepository leadRepository;
    private final NoteRepository noteRepository;
    private final ActivityRepository activityRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, LeadRepository leadRepository,
                           NoteRepository noteRepository, ActivityRepository activityRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.leadRepository = leadRepository;
        this.noteRepository = noteRepository;
        this.activityRepository = activityRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            // Seed Users
            User admin = new User("Alice Admin", "admin@leadflow.com", passwordEncoder.encode("admin123"), Role.ROLE_ADMIN);
            User jane = new User("Jane Doe", "jane@leadflow.com", passwordEncoder.encode("sales123"), Role.ROLE_MEMBER);
            User john = new User("John Smith", "john@leadflow.com", passwordEncoder.encode("sales123"), Role.ROLE_MEMBER);

            admin = userRepository.save(admin);
            jane = userRepository.save(jane);
            john = userRepository.save(john);

            // Seed Sample Leads
            createSampleLead("Acme Enterprise Modernization", "Robert Vance", "robert@acme.com", "+1-555-0192",
                    "Acme Corp", new BigDecimal("45000.00"), "Website Inquiry", LeadStatus.QUALIFIED, jane,
                    "Client requested custom enterprise deployment quote.", admin);

            createSampleLead("Global Logistics CRM Integration", "Sarah Jenkins", "sarah@globallogistics.io", "+1-555-0841",
                    "Global Logistics", new BigDecimal("78000.00"), "Public Capture Form", LeadStatus.IN_PROGRESS, john,
                    "Demo completed on Tuesday. Procurement team reviewing proposal.", jane);

            createSampleLead("FinTech API Cloud Security", "Marcus Chen", "marcus@fincloud.net", "+1-555-0377",
                    "FinCloud Solutions", new BigDecimal("120000.00"), "Referral", LeadStatus.CONTACTED, jane,
                    "Initial discovery call completed. Scheduled follow-up with CTO.", admin);

            createSampleLead("Retail Chain POS Upgrade", "Elena Rostova", "elena@omni-retail.com", "+1-555-0914",
                    "Omni Retail Group", new BigDecimal("32000.00"), "Public Capture Form", LeadStatus.NEW, null,
                    null, null);

            createSampleLead("Healthcare Patient Portal", "Dr. David Miller", "dmiller@metrohealth.org", "+1-555-0422",
                    "Metro Health Systems", new BigDecimal("95000.00"), "Inbound Email", LeadStatus.CONVERTED, john,
                    "Contract signed! Onboarding phase initiated.", admin);

            createSampleLead("Startup SaaS Tier Expansion", "Alex Rivera", "alex@launchpad.app", "+1-555-0105",
                    "Launchpad App", new BigDecimal("15000.00"), "Direct Contact", LeadStatus.UNQUALIFIED, jane,
                    "Current budget too low for custom enterprise tier.", jane);
        }
    }

    private void createSampleLead(String title, String contactName, String contactEmail, String contactPhone,
                                  String company, BigDecimal estimatedValue, String source, LeadStatus status,
                                  User assignedTo, String initialNoteContent, User noteAuthor) {
        Lead lead = new Lead(title, contactName, contactEmail, contactPhone, company, estimatedValue, source);
        lead.setStatus(status);
        lead.setAssignedTo(assignedTo);

        Lead savedLead = leadRepository.save(lead);

        Activity createAct = new Activity(savedLead, null, "LEAD_CREATED", "Lead registered in pipeline via " + source);
        activityRepository.save(createAct);

        if (assignedTo != null) {
            Activity assignAct = new Activity(savedLead, null, "LEAD_ASSIGNED", "Assigned lead to " + assignedTo.getName());
            activityRepository.save(assignAct);
        }

        if (status != LeadStatus.NEW) {
            Activity statusAct = new Activity(savedLead, assignedTo, "STATUS_CHANGED", "Pipeline status updated to " + status);
            activityRepository.save(statusAct);
        }

        if (initialNoteContent != null && noteAuthor != null) {
            Note note = new Note(savedLead, noteAuthor, initialNoteContent);
            noteRepository.save(note);

            Activity noteAct = new Activity(savedLead, noteAuthor, "NOTE_ADDED", "Added note: \"" + initialNoteContent + "\"");
            activityRepository.save(noteAct);
        }
    }
}
