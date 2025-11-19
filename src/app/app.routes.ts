import { Routes } from '@angular/router';
import { CadastroServidor } from './features/cadastro-servidor/cadastro-servidor';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cadastro' },
  { path: 'cadastro', component: CadastroServidor }
];
