import { Routes } from '@angular/router';
import { dashboardSummaryResolver } from './core/dashboard-summary.resolver';
import { featureEnabledGuard } from './core/feature-enabled.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then((page) => page.Dashboard),
    resolve: {
      summary: dashboardSummaryResolver,
    },
    title: 'Painel | Angular Referencia',
  },
  {
    path: 'tarefas',
    loadComponent: () => import('./pages/tasks/tasks').then((page) => page.Tasks),
    canActivate: [featureEnabledGuard],
    data: {
      feature: 'tasks',
      enabled: true,
    },
    title: 'Tarefas | Angular Referencia',
  },
  {
    path: 'conceitos',
    loadComponent: () =>
      import('./pages/concepts/concepts').then((page) => page.Concepts),
    title: 'Conceitos | Angular Referencia',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
