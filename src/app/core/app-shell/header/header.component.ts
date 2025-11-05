import { Component, effect, inject } from '@angular/core';
import { NotesService } from '../../../features/notes/services/notes/notes.service';
import { CreateNote, Note } from '../../../shared/models/note.model';
import { ThemeService } from '../../services/theme/theme.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private notesService = inject(NotesService);
  private themeService = inject(ThemeService);

  preferredColorScheme: 'light' | 'dark' = this.themeService.theme$();

  d = new Date();

  constructor() {
    effect(() => {
      this.preferredColorScheme = this.themeService.theme$();
    });
  }

  createNote() {
    const note: Note = this.notesService.createNote();

    this.notesService.viewNote(note);
  }

  toggleColorScheme(theme: 'light' | 'dark') {
    this.themeService.toggleColorScheme(theme);
  }
}
