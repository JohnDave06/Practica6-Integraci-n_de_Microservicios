import { Routes } from '@angular/router';
import { CatalogoScreenComponent } from './screens/catalogo-screen/catalogo-screen';
import { DetalleScreenComponent } from './screens/detalle-screen/detalle-screen';
import { PostulacionScreenComponent } from './screens/postulacion-screen/postulacion-screen';
import { ContactoScreenComponent } from './screens/contacto-screen/contacto-screen';
import { PostulacionesListaScreenComponent } from './screens/postulaciones-lista-screen/postulaciones-lista-screen';

export const routes: Routes = [
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' },
  { path: 'catalogo', component: CatalogoScreenComponent },
  { path: 'detalle/:id', component: DetalleScreenComponent },
  { path: 'postular', component: PostulacionScreenComponent },
  { path: 'postular/:id', component: PostulacionScreenComponent },
  { path: 'contacto', component: ContactoScreenComponent },
  { path: 'postulaciones', component: PostulacionesListaScreenComponent },
  { path: '**', redirectTo: '/catalogo' }
];
