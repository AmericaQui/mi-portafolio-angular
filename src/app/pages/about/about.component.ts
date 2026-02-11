import { Component } from '@angular/core';
import { PerfilComponent } from '../../perfil/perfil.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    PerfilComponent
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

}
