import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'proprietarios',
    loadComponent: () =>
      import('./features/proprietarios/proprietarios-list/proprietarios-list.component').then(m => m.ProprietariosListComponent)
  },
  {
    path: 'proprietarios/:id',
    loadComponent: () =>
      import('./features/proprietarios/proprietario-detalhe/proprietario-detalhe.component').then(m => m.ProprietarioDetalheComponent)
  },
  {
    path: 'veiculos',
    loadComponent: () =>
      import('./features/veiculos/veiculos-list/veiculos-list.component').then(m => m.VeiculosListComponent)
  },
  {
    path: 'autuacoes',
    loadComponent: () =>
      import('./features/autuacoes/autuacoes-page/autuacoes-page.component').then(m => m.AutuacoesPageComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];

