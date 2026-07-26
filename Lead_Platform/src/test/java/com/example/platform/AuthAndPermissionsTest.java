package com.example.platform;

import com.example.platform.dto.AuthRequest;
import com.example.platform.dto.AuthResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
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

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class AuthAndPermissionsTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String adminToken;
    private String memberToken;

    @BeforeEach
    public void setupTokens() throws Exception {
        // Authenticate Admin
        AuthRequest adminReq = new AuthRequest("admin@leadflow.com", "admin123");
        MvcResult adminRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(adminReq)))
                .andExpect(status().isOk())
                .andReturn();

        AuthResponse adminAuth = objectMapper.readValue(adminRes.getResponse().getContentAsString(), AuthResponse.class);
        this.adminToken = adminAuth.getToken();

        // Authenticate Member
        AuthRequest memberReq = new AuthRequest("jane@leadflow.com", "sales123");
        MvcResult memberRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(memberReq)))
                .andExpect(status().isOk())
                .andReturn();

        AuthResponse memberAuth = objectMapper.readValue(memberRes.getResponse().getContentAsString(), AuthResponse.class);
        this.memberToken = memberAuth.getToken();
    }

    @Test
    public void publicLeadSubmission_succeedsWithoutAuth() throws Exception {
        Map<String, Object> publicLead = new HashMap<>();
        publicLead.put("title", "Test Public Submission");
        publicLead.put("contactName", "Jane Test");
        publicLead.put("contactEmail", "janetest@example.com");
        publicLead.put("estimatedValue", new BigDecimal("15000.00"));

        mockMvc.perform(post("/api/public/leads")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(publicLead)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("NEW"))
                .andExpect(jsonPath("$.title").value("Test Public Submission"));
    }

    @Test
    public void protectedEndpoint_returns401WhenUnauthenticated() throws Exception {
        mockMvc.perform(get("/api/leads"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    public void memberRole_attemptingAdminReassignmentOrDelete_returns403Forbidden() throws Exception {
        // Attempt Reassign as Member
        Map<String, Object> assignReq = new HashMap<>();
        assignReq.put("assignedToUserId", 2L);

        mockMvc.perform(patch("/api/leads/1/assign")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(assignReq)))
                .andExpect(status().isForbidden());

        // Attempt Delete as Member
        mockMvc.perform(delete("/api/leads/1")
                        .header("Authorization", "Bearer " + memberToken))
                .andExpect(status().isForbidden());
    }

    @Test
    public void adminRole_executingReassignment_succeeds() throws Exception {
        Map<String, Object> assignReq = new HashMap<>();
        assignReq.put("assignedToUserId", 3L);

        mockMvc.perform(patch("/api/leads/1/assign")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(assignReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assignedTo.id").value(3));
    }

    @Test
    public void corsPreflightRequest_succeedsForVercelOrigin() throws Exception {
        mockMvc.perform(options("/api/auth/login")
                        .header("Origin", "https://lead-flow-63ut95wnt-personal-1c8a.vercel.app")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "https://lead-flow-63ut95wnt-personal-1c8a.vercel.app"))
                .andExpect(header().string("Access-Control-Allow-Credentials", "true"));
    }
}

