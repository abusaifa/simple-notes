package com.example.notes.service;

import com.example.notes.entity.Note;
import org.springframework.data.domain.Page;

import java.util.List;

public interface NoteService {
    Note createNote(Note note);
    List<Note> getNotes();
    Note getNoteById(int id);
    Page<Note> getUserNotes(int userId, int pageNumber, int pageSize);
    Note updateNote(int id, Note note);
    void deleteNote(int id);
}
