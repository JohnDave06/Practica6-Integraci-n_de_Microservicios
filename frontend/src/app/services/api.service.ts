import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  // Mascotas
  getMascotas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/mascotas`);
  }

  getMascota(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/api/mascotas/${id}`);
  }

  // Postulaciones
  getPostulaciones(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:3002/api/postulaciones');
  }

  crearPostulacion(data: any): Observable<any> {
    return this.http.post<any>('http://localhost:3002/api/postulaciones', data);
  }

  getEstadisticas(): Observable<any> {
    return this.http.get<any>('http://localhost:3002/api/postulaciones/estadisticas');
  }

  // Contacto
  enviarMensaje(data: any): Observable<any> {
    return this.http.post<any>('http://localhost:3003/api/mensajes', data);
  }

  getMensajes(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:3003/api/mensajes');
  }
}
