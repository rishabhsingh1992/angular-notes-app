import { Injectable, signal } from '@angular/core';
import {
  CreateNote,
  Note,
  UpdateNote,
} from '../../../../shared/models/note.model';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  d = new Date();
  notes$ = signal<Note[]>([]);
  note$ = signal<Note | null>(null);

  constructor() {
    this.loadNotes();
  }

  loadNotes() {
    const notes = JSON.parse(localStorage.getItem('notes') || '');
    if (notes) {
      this.notes$.set(notes);
    }
  }

  getNoteById() {}

  createNote(note: CreateNote = { title: '', body: '' }) {
    const notes = this.notes$();

    const createdNote: Note = {
      noteId: Date.now().toString(),
      title: note.title,
      body: note.body,
      createdAt: this.d.toISOString(),
      updatedAt: this.d.toISOString(),
    };

    this.notes$.set([createdNote, ...notes]);
    this.storeNotes();

    return createdNote;
  }

  updateNote(id: string, note: UpdateNote) {
    this.notes$.update((notes) =>
      notes.map((n) =>
        n.noteId === id
          ? {
              ...n,
              title: note.title,
              body: note.body,
              updatedAt: this.d.toISOString(),
            }
          : n
      )
    );

    this.storeNotes();
  }

  deleteNote(id: string) {
    this.notes$.update((notes) => notes.filter((n) => n.noteId !== id));
    this.storeNotes();
  }

  storeNotes() {
    const notes = this.notes$();
    localStorage.setItem('notes', JSON.stringify(notes));
  }

  viewNote(note: Note) {
    this.note$.set(note);
  }
}
