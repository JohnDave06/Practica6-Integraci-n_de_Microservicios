import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private localCache: any[] = [];

  constructor(private apiService: ApiService) {
    this.loadFromBackend();
  }

  // Cargar postulaciones desde el backend
  loadFromBackend() {
    this.apiService.getPostulaciones().subscribe({
      next: (data) => {
        this.localCache = data;
      },
      error: (err) => {
        console.error('Error cargando postulaciones:', err);
      }
    });
  }

  // Obtener todas las postulaciones
  getPostulaciones(): Observable<any[]> {
    return this.apiService.getPostulaciones();
  }

  // Guardar una postulación en el backend
  guardarPostulacion(postulacion: any): Observable<any> {
    return this.apiService.crearPostulacion(postulacion);
  }

  // Obtener estadísticas
  getEstadisticas(): Observable<any> {
    return this.apiService.getEstadisticas();
  }

  // Método auxiliar: buscar en cache local
  buscarLocalmente(criterio: any): any[] {
    return this.localCache.filter(item => {
      return Object.keys(criterio).every(key => item[key] === criterio[key]);
    });
  }
}
