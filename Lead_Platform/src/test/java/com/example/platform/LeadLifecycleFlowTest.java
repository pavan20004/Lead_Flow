package com.example.platform;

import com.example.platform.dto.AuthRequest;
import com.example.platform.dto.AuthResponse;
import com.fasterxml.jackson.databind.JsonNode;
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
public class LeadLifecycleFlowTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String adminToken;
    private String memberToken;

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

    @Test
    public void coreFlow1_publicCaptureToAdminAssignment() throws Exception {
        // Step 1: Public captures lead
        Map<String, Object> publicLead = new HashMap<>();
        publicLead.put("title", "LifecycleFlow Cloud Migration");
        publicLead.put("contactName", "Michael Scott");
        publicLead.put("contactEmail", "michael@dundermifflin.com");
        publicLead.put("company", "Dunder Mifflin");
        publicLead.put("estimatedValue", new BigDecimal("60000.00"));
        publicLead.put("initialNote", "Urgent requirement for enterprise software.");

        MvcResult createRes = mockMvc.perform(post("/api/public/leads")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(publicLead)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("NEW"))
                .andReturn();

        JsonNode leadNode = objectMapper.readTree(createRes.getResponse().getContentAsString());
        long leadId = leadNode.get("id").asLong();

        // Step 2: Admin queries paginated REST API
        mockMvc.perform(get("/api/leads")
                        .header("Authorization", "Bearer " + adminToken)
                        .param("status", "NEW")
                        .param("search", "LifecycleFlow"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value(leadId))
                .andExpect(jsonPath("$.content[0].title").value("LifecycleFlow Cloud Migration"));

        // Step 3: Admin assigns lead to Member (Jane - ID 2)
        Map<String, Object> assignReq = new HashMap<>();
        assignReq.put("assignedToUserId", 2L);

        mockMvc.perform(patch("/api/leads/" + leadId + "/assign")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(assignReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assignedTo.id").value(2));
    }

    @Test
    public void coreFlow2_memberStatusUpdateNotesAndActivityTrail() throws Exception {
        // Step 1: Create a lead
        Map<String, Object> leadReq = new HashMap<>();
        leadReq.put("title", "Flow2 Telecom System");
        leadReq.put("contactName", "Jim Halpert");
        leadReq.put("contactEmail", "jim@dundermifflin.com");
        leadReq.put("status", "CONTACTED");
        leadReq.put("assignedToUserId", 2L);

        MvcResult createRes = mockMvc.perform(post("/api/leads")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(leadReq)))
                .andExpect(status().isCreated())
                .andReturn();

        long leadId = objectMapper.readTree(createRes.getResponse().getContentAsString()).get("id").asLong();

        // Step 2: Member updates status to QUALIFIED
        Map<String, Object> statusReq = new HashMap<>();
        statusReq.put("status", "QUALIFIED");
        statusReq.put("comment", "Budget and timeline verified with VP.");

        mockMvc.perform(patch("/api/leads/" + leadId + "/status")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(statusReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("QUALIFIED"));

        // Step 3: Member adds timestamped note
        Map<String, Object> noteReq = new HashMap<>();
        noteReq.put("content", "Follow-up demo scheduled for next Monday.");

        mockMvc.perform(post("/api/leads/" + leadId + "/notes")
                        .header("Authorization", "Bearer " + memberToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(noteReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.notes[0].content").value("Follow-up demo scheduled for next Monday."));

        // Step 4: Verify full lead details with notes and activity audit trail
        mockMvc.perform(get("/api/leads/" + leadId)
                        .header("Authorization", "Bearer " + memberToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("QUALIFIED"))
                .andExpect(jsonPath("$.notes[0].author.name").value("Jane Doe"))
                .andExpect(jsonPath("$.activities[0].action").value("NOTE_ADDED"))
                .andExpect(jsonPath("$.activities[1].action").value("STATUS_CHANGED"));
    }
}
