import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'tarefas',
    loadComponent: () =>
      import('./tarefas/tarefas.page').then((m) => m.TarefasPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];