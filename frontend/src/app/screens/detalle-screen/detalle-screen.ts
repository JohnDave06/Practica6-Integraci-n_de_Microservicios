import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Pet } from '../../models/pet.model';

@Component({
  selector: 'app-detalle-screen',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle-screen.html',
  styleUrls: ['./detalle-screen.scss']
})
export class DetalleScreenComponent implements OnInit {
  mascota: Pet | null = null;
  cargando = true;
  error: string | null = null;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.cargarMascota(id);
    });
  }

  cargarMascota(id: number) {
    this.cargando = true;
    this.apiService.getMascota(id).subscribe({
      next: (data) => {
        this.mascota = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar mascota:', err);
        this.error = 'No se pudo cargar la mascota';
        this.cargando = false;
      }
    });
  }

  postular() {
    // Navegar directamente a pantalla de postulación con ID de mascota
    this.router.navigate(['/postular', this.mascota?.id]);
  }
}
