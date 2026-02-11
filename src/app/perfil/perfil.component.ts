import { Component } from '@angular/core';
import { ProjectsComponent } from "../projects/projects.component";


@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [ProjectsComponent],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

}
