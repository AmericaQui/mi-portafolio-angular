import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ 
    FormsModule,
    NgIf,
    CommonModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  nombre = '';
  email = '';
  mensaje = '';

  enviado = false;

  enviar() {
    const templateParams = {
      from_name: this.nombre,
      from_email: this.email,
      message: this.mensaje
    };

    emailjs.send(
      'service_18v89bb',
      'template_2g2ods6',
      templateParams,
      'E6i-ukReVLePlvB1F'
    )
    .then(() => {

      Swal.fire({
        title: '¡Mensaje enviado!',
        text: 'Muchas gracias, te respondere pronto',
        icon: 'success',
        draggable: true,
        confirmButtonColor: '#f8a5c2'
      });

      this.nombre = '';
      this.email = '';
      this.mensaje = '';

    }).catch((error) => {

      Swal.fire({
        title: 'Ups...',
        text: 'Algo salió mal',
        icon: 'error'
      });
      
      console.error('Error al enviar:', error);
    });
  }
}
