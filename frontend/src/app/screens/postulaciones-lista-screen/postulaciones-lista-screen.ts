import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-postulaciones-lista-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './postulaciones-lista-screen.html',
  styleUrls: ['./postulaciones-lista-screen.scss']
})
export class PostulacionesListaScreenComponent implements OnInit {
  postulaciones: any[] = [];
  estadisticas: any = null;
  cargando = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.cargarPostulaciones();
    this.cargarEstadisticas();
  }

  cargarPostulaciones() {
    this.apiService.getPostulaciones().subscribe({
      next: (data) => {
        this.postulaciones = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar postulaciones:', err);
        this.error = 'No se pudieron cargar las postulaciones';
        this.cargando = false;
      }
    });
  }

  cargarEstadisticas() {
    this.apiService.getEstadisticas().subscribe({
      next: (data) => {
        this.estadisticas = data;
      },
      error: (err) => {
        console.error('Error al cargar estadísticas:', err);
      }
    });
  }
}
