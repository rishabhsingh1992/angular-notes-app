import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../../shared/ui/card/card.component';
import { NotesService } from '../services/notes/notes.service';
import { Note } from '../../../shared/models/note.model';
@Component({
  selector: 'app-list',
  imports: [CardComponent, CommonModule, FormsModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent {
  notesService = inject(NotesService);

  notes = this.notesService.notes$;

  selectedNote?: Note;

  viewNote(note: Note) {
    this.selectedNote = note;
    this.notesService.viewNote(note);
  }
}
