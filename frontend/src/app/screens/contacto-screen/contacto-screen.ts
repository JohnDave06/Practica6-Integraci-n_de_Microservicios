import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contacto-screen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto-screen.html',
  styleUrls: ['./contacto-screen.scss']
})
export class ContactoScreenComponent {
  formulario = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  enviando = false;
  error: string | null = null;
  exito = false;

  constructor(private apiService: ApiService) {}

  enviarMensaje() {
    if (!this.formulario.nombre || !this.formulario.correo || !this.formulario.mensaje) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    this.enviando = true;
    this.error = null;
    this.exito = false;

    this.apiService.enviarMensaje(this.formulario).subscribe({
      next: (data) => {
        this.exito = true;
        this.enviando = false;
        // Limpiar formulario
        this.formulario = {
          nombre: '',
          correo: '',
          mensaje: ''
        };
        setTimeout(() => {
          this.exito = false;
        }, 3000);
      },
      error: (err) => {
        this.enviando = false;
        this.error = 'Error al enviar el mensaje';
      }
    });
  }
}
