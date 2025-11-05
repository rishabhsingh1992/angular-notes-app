import { Component } from '@angular/core';
import { ListComponent } from "./list/list.component";
import { EditorComponent } from "./editor/editor.component";

@Component({
  selector: 'app-notes',
  imports: [ListComponent, EditorComponent],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css'
})
export class NotesComponent {

}
