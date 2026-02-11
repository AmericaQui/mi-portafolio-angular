import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

  proyectos = [ 
    {
      titulo: 'Portafolio personal',
      descripcion: 'Sitio web creado con Angular y CSS Grid.'
    },
    {
      titulo: 'Landing Page',
      descripcion: 'Diseño responsive enfocado en UI'
    },
    {
      titulo: 'Dashboard',
      descripcion: 'Visualización de datos con diseño limpio.'
    }
  ];

}
