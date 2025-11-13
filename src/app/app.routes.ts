import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { SubirFichero } from './components/subir-fichero/subir-fichero';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'cargarfichero', component: SubirFichero },
];
