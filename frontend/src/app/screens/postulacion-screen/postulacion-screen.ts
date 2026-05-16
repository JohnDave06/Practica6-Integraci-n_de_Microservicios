import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-postulacion-screen',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './postulacion-screen.html',
  styleUrls: ['./postulacion-screen.scss']
})
export class PostulacionScreenComponent implements OnInit {
  formulario = {
    nombre_solicitante: '',
    correo: '',
    nombre_mascota: '',
    experiencia_previa: '',
    descripcion_hogar: ''
  };

  enviando = false;
  error: string | null = null;
  exito = false;
  mascotas: any[] = [];
  mascotaSeleccionada: any = null;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.cargarMascotas();
    // Verificar si viene un ID de mascota en la URL
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.mascotaSeleccionada = params['id'];
        this.formulario.nombre_mascota = params['id'];
      }
    });
  }

  cargarMascotas() {
    this.apiService.getMascotas().subscribe({
      next: (data) => {
        this.mascotas = data;
        // Si viene un ID, pre-seleccionar esa mascota
        if (this.mascotaSeleccionada) {
          const mascota = data.find(m => m.id == this.mascotaSeleccionada);
          if (mascota) {
            this.formulario.nombre_mascota = mascota.id;
          }
        }
      },
      error: (err) => {
        console.error('Error al cargar mascotas:', err);
      }
    });
  }

  enviarPostulacion() {
    this.enviando = true;
    this.error = null;
    this.exito = false;

    this.apiService.crearPostulacion(this.formulario).subscribe({
      next: (data) => {
        this.exito = true;
        this.enviando = false;
        // Limpiar formulario
        this.formulario = {
          nombre_solicitante: '',
          correo: '',
          nombre_mascota: '',
          experiencia_previa: '',
          descripcion_hogar: ''
        };
        setTimeout(() => {
          this.exito = false;
        }, 3000);
      },
      error: (err) => {
        this.enviando = false;
        if (err.status === 409) {
          this.error = 'Ya existe una postulación para esta mascota con este nombre';
        } else {
          this.error = 'Error al enviar la postulación';
        }
      }
    });
  }
}
