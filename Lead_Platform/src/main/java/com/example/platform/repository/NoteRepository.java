package com.example.platform.repository;

import com.example.platform.model.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {
    List<Note> findByLeadIdOrderByCreatedAtDesc(Long leadId);
}
