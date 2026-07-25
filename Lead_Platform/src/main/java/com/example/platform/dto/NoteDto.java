package com.example.platform.dto;

import com.example.platform.model.Note;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class NoteDto {
    private Long id;
    private Long leadId;
    private UserDto author;

    @NotBlank(message = "Note content cannot be empty")
    private String content;

    private LocalDateTime createdAt;

    public NoteDto() {
    }

    public NoteDto(Long id, Long leadId, UserDto author, String content, LocalDateTime createdAt) {
        this.id = id;
        this.leadId = leadId;
        this.author = author;
        this.content = content;
        this.createdAt = createdAt;
    }

    public static NoteDto fromEntity(Note note) {
        if (note == null) return null;
        return new NoteDto(
                note.getId(),
                note.getLead() != null ? note.getLead().getId() : null,
                UserDto.fromEntity(note.getAuthor()),
                note.getContent(),
                note.getCreatedAt()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getLeadId() {
        return leadId;
    }

    public void setLeadId(Long leadId) {
        this.leadId = leadId;
    }

    public UserDto getAuthor() {
        return author;
    }

    public void setAuthor(UserDto author) {
        this.author = author;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
