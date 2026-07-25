package com.example.platform;

import com.example.platform.dto.AuthRequest;
import com.example.platform.dto.AuthResponse;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class LeadStatusAuthorizationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String adminToken;
    private String pavanToken; // Member 1 (Jane Doe - ID 2)
    private String rahulToken; // Member 2 (John Smith - ID 3)

    @BeforeEach
    public void setupTokens() throws Exception {
        // Admin Token
        AuthRequest adminReq = new AuthRequest("admin@leadflow.com", "admin123");
        MvcResult adminRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(adminReq)))
                .andExpect(status().isOk())
                .andReturn();
        this.adminToken = objectMapper.readValue(adminRes.getResponse().getContentAsString(), AuthResponse.class).getToken();

        // Pavan Token (Member 1: jane@leadflow.com)
        AuthRequest pavanReq = new AuthRequest("jane@leadflow.com", "sales123");
        MvcResult pavanRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(pavanReq)))
                .andExpect(status().isOk())
                .andReturn();
        this.pavanToken = objectMapper.readValue(pavanRes.getResponse().getContentAsString(), AuthResponse.class).getToken();

        // Rahul Token (Member 2: john@leadflow.com)
        AuthRequest rahulReq = new AuthRequest("john@leadflow.com", "sales123");
        MvcResult rahulRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(rahulReq)))
                .andExpect(status().isOk())
                .andReturn();
        this.rahulToken = objectMapper.readValue(rahulRes.getResponse().getContentAsString(), AuthResponse.class).getToken();
    }

    private Long createLeadAssignedTo(Long assignedToUserId) throws Exception {
        Map<String, Object> leadReq = new HashMap<>();
        leadReq.put("title", "Status Auth Test Lead");
        leadReq.put("contactName", "Rahul Sharma");
        leadReq.put("contactEmail", "rahul.sharma@example.com");
        leadReq.put("status", "NEW");
        if (assignedToUserId != null) {
            leadReq.put("assignedToUserId", assignedToUserId);
        }

        MvcResult result = mockMvc.perform(post("/api/leads")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(leadReq)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.get("id").asLong();
    }

    @Test
    @DisplayName("Test 1 — Admin can update any lead status")
    public void test1_adminCanUpdateAnyLead() throws Exception {
        // Given a lead assigned to Pavan (ID 2)
        Long leadId = createLeadAssignedTo(2L);

        // When ADMIN changes: NEW -> CONTACTED
        Map<String, Object> updateReq = new HashMap<>();
        updateReq.put("status", "CONTACTED");

        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));
    }

    @Test
    @DisplayName("Test 2 — Assigned Member can update status")
    public void test2_assignedMemberCanUpdateStatus() throws Exception {
        // Given lead assigned to Pavan (ID 2)
        Long leadId = createLeadAssignedTo(2L);

        // When Pavan changes: NEW -> CONTACTED
        Map<String, Object> updateReq = new HashMap<>();
        updateReq.put("status", "CONTACTED");

        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + pavanToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));
    }

    @Test
    @DisplayName("Test 3 — Different Member cannot update another member's lead status")
    public void test3_differentMemberCannotUpdateStatus() throws Exception {
        // Given lead assigned to Pavan (ID 2)
        Long leadId = createLeadAssignedTo(2L);

        // When Rahul (John - ID 3) attempts to change status to WON
        Map<String, Object> updateReq = new HashMap<>();
        updateReq.put("status", "WON");

        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + rahulToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isForbidden());

        // Verify status remains unchanged (NEW)
        mockMvc.perform(get("/api/leads/" + leadId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("NEW"));
    }

    @Test
    @DisplayName("Test 4 — Member cannot update unassigned lead status")
    public void test4_memberCannotUpdateUnassignedLead() throws Exception {
        // Given: assignedUser = null
        Long leadId = createLeadAssignedTo(null);

        // When MEMBER attempts to update status
        Map<String, Object> updateReq = new HashMap<>();
        updateReq.put("status", "CONTACTED");

        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + pavanToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isForbidden());

        // Verify status remains unchanged (NEW)
        mockMvc.perform(get("/api/leads/" + leadId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("NEW"));
    }

    @Test
    @DisplayName("Test 5 — Status activity is recorded on successful update")
    public void test5_statusActivityIsRecorded() throws Exception {
        // Given lead assigned to Pavan
        Long leadId = createLeadAssignedTo(2L);

        // When Pavan updates NEW -> CONTACTED
        Map<String, Object> updateReq = new HashMap<>();
        updateReq.put("status", "CONTACTED");

        MvcResult result = mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + pavanToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode leadNode = objectMapper.readTree(result.getResponse().getContentAsString());
        JsonNode activities = leadNode.get("activities");
        assertTrue(activities.size() > 0, "Activities should not be empty");

        // Verify status activity contains old and new status info and performer
        boolean foundStatusActivity = false;
        for (JsonNode act : activities) {
            if ("STATUS_CHANGED".equals(act.get("action").asText())) {
                foundStatusActivity = true;
                String details = act.get("details").asText();
                assertTrue(details.contains("NEW"), "Details should mention old status NEW");
                assertTrue(details.contains("CONTACTED"), "Details should mention new status CONTACTED");
                assertEquals("Jane Doe", act.get("performer").get("name").asText());
            }
        }
        assertTrue(foundStatusActivity, "STATUS_CHANGED activity record should be present");
    }
}
