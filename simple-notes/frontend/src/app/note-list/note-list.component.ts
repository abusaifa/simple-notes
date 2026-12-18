import { Component, OnInit } from '@angular/core';
import { Note, NotePage } from '../models/note.model';
import { NoteService } from '../services/note.service';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html',
  styleUrls: ['./note-list.component.css']
})
export class NoteListComponent implements OnInit {
  notes: Note[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  title: string = '';
  description: string = '';
  editId: number | null = null;
  pageNumber: number = 0;
  totalPages: number = 0;

  constructor(private noteService: NoteService) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.loading = true;
    this.errorMessage = '';
    this.noteService.getUserNotes(1, this.pageNumber, 5).subscribe({
      next: (data: NotePage) => {
        this.notes = data.content;
        this.totalPages = data.totalPages;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load notes.';
        this.loading = false;
      }
    });
  }

  saveNote(): void {
    if (!this.title) return;
    if (this.editId !== null) {
      this.noteService.updateNote(this.editId, {
        title: this.title,
        description: this.description
      }).subscribe({
        next: () => {
          this.editId = null;
          this.title = '';
          this.description = '';
          this.loadNotes();
        }
      });
    } else {
      this.noteService.createNote({
        title: this.title,
        description: this.description,
        userId: 1
      }).subscribe({
        next: () => {
          this.title = '';
          this.description = '';
          this.loadNotes();
        }
      });
    }
  }

  startEdit(note: Note): void {
    this.editId = note.id ?? null;
    this.title = note.title;
    this.description = note.description;
  }

  removeNote(id?: number): void {
    if (!id) return;
    this.noteService.deleteNote(id).subscribe({
      next: () => {
        this.loadNotes();
      }
    });
  }

  prev(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.loadNotes();
    }
  }

  next(): void {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber++;
      this.loadNotes();
    }
  }
}
