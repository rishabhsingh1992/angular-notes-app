import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { FooterComponent } from "./footer/footer.component";
import { RouterOutlet } from "@angular/router";
import { NotesComponent } from "../../features/notes/notes.component";

@Component({
  selector: 'app-shell',
  imports: [HeaderComponent, FooterComponent, RouterOutlet, NotesComponent],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.css'
})
export class AppShellComponent {

}
