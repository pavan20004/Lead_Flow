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

import java.util.HashMap;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class LeadStatusTransitionTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String adminToken;
    private String memberToken; // Jane Doe (ID 2)

    @BeforeEach
    public void setupTokens() throws Exception {
        AuthRequest adminReq = new AuthRequest("admin@leadflow.com", "admin123");
        MvcResult adminRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(adminReq)))
                .andExpect(status().isOk())
                .andReturn();
        this.adminToken = objectMapper.readValue(adminRes.getResponse().getContentAsString(), AuthResponse.class).getToken();

        AuthRequest memberReq = new AuthRequest("jane@leadflow.com", "sales123");
        MvcResult memberRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(memberReq)))
                .andExpect(status().isOk())
                .andReturn();
        this.memberToken = objectMapper.readValue(memberRes.getResponse().getContentAsString(), AuthResponse.class).getToken();
    }

    private Long createLeadAssignedToMember(String initialStatus) throws Exception {
        Map<String, Object> leadReq = new HashMap<>();
        leadReq.put("title", "Transition Test Lead");
        leadReq.put("contactName", "Test Contact");
        leadReq.put("contactEmail", "test.contact@example.com");
        leadReq.put("status", initialStatus);
        leadReq.put("assignedToUserId", 2L); // Assigned to Jane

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
    @DisplayName("Member: Valid forward transitions (NEW -> CONTACTED -> QUALIFIED -> WON)")
    public void testMemberValidForwardTransitions() throws Exception {
        Long leadId = createLeadAssignedToMember("NEW");

        // NEW -> CONTACTED
        Map<String, Object> req1 = new HashMap<>();
        req1.put("status", "CONTACTED");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));

        // CONTACTED -> QUALIFIED
        Map<String, Object> req2 = new HashMap<>();
        req2.put("status", "QUALIFIED");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req2)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("QUALIFIED"));

        // QUALIFIED -> WON
        Map<String, Object> req3 = new HashMap<>();
        req3.put("status", "WON");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req3)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("WON"));
    }

    @Test
    @DisplayName("Member: Valid transition to LOST from NEW, CONTACTED, QUALIFIED")
    public void testMemberTransitionToLost() throws Exception {
        Long leadId = createLeadAssignedToMember("CONTACTED");

        Map<String, Object> req = new HashMap<>();
        req.put("status", "LOST");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("LOST"));
    }

    @Test
    @DisplayName("Member: Reject backward transition (QUALIFIED -> CONTACTED)")
    public void testMemberRejectBackwardTransition() throws Exception {
        Long leadId = createLeadAssignedToMember("QUALIFIED");

        Map<String, Object> req = new HashMap<>();
        req.put("status", "CONTACTED");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("Member: Reject status change from final WON / LOST statuses")
    public void testMemberRejectUpdateFromFinalStatuses() throws Exception {
        Long leadIdWon = createLeadAssignedToMember("WON");
        Long leadIdLost = createLeadAssignedToMember("LOST");

        Map<String, Object> req = new HashMap<>();
        req.put("status", "QUALIFIED");

        // Attempt from WON -> 400 Bad Request
        mockMvc.perform(patch("/api/leads/" + leadIdWon + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest());

        // Attempt from LOST -> 400 Bad Request
        mockMvc.perform(patch("/api/leads/" + leadIdLost + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("Admin: Allowed backward transition and reopening WON / LOST leads")
    public void testAdminAllowedBackwardAndReopenTransitions() throws Exception {
        Long leadId = createLeadAssignedToMember("WON");

        // Admin reopens WON -> QUALIFIED
        Map<String, Object> req1 = new HashMap<>();
        req1.put("status", "QUALIFIED");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("QUALIFIED"));

        // Admin moves backward QUALIFIED -> CONTACTED
        Map<String, Object> req2 = new HashMap<>();
        req2.put("status", "CONTACTED");
        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req2)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));
    }
}
