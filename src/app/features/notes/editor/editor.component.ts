import { Component, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../services/notes/notes.service';

@Component({
  selector: 'app-editor',
  imports: [FormsModule],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.css',
})
export class EditorComponent {
  notesService = inject(NotesService);

  title: string = '';
  body: string = '';

  autoSaveNoteTimeout: number = 0;

  constructor() {
    effect(() => {
      const note = this.notesService.note$();
      if (note) {
        this.title = note.title;
        this.body = note.body;
      }
    });
  }

  onSaveNote() {
    const note = this.notesService.note$();

    if (!note) {
      return;
    }

    this.notesService.updateNote(note?.noteId, {
      title: this.title,
      body: this.body,
    });
  }

  onDeleteNote() {
    const note = this.notesService.note$();

    if (!note) {
      return;
    }

    this.notesService.deleteNote(note?.noteId);
  }

  onAutoSaveNote() {
    clearTimeout(this.autoSaveNoteTimeout);

    this.autoSaveNoteTimeout = window.setTimeout(() => {
      this.onSaveNote();
    }, 5000);
  }
}
