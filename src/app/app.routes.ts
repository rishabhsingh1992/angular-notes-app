import { Routes } from '@angular/router';
import { AppShellComponent } from './core/app-shell/app-shell.component';
import { NotesComponent } from './features/notes/notes.component';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    // children: [{ path: '', component: NotesComponent }],
  },
];
