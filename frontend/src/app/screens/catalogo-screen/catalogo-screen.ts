import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Pet } from '../../models/pet.model';

@Component({
  selector: 'app-catalogo-screen',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalogo-screen.html',
  styleUrls: ['./catalogo-screen.scss']
})
export class CatalogoScreenComponent implements OnInit {
  mascotas: Pet[] = [];
  cargando = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.cargarMascotas();
  }

  cargarMascotas() {
    this.cargando = true;
    this.apiService.getMascotas().subscribe({
      next: (data) => {
        this.mascotas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar mascotas:', err);
        this.error = 'No se pudieron cargar las mascotas';
        this.cargando = false;
      }
    });
  }
}
