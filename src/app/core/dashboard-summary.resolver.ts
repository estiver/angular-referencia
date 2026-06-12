import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { TasksService } from './tasks.service';

export interface DashboardSummary {
  total: number;
  completed: number;
  remainingEstimate: number;
}

export const dashboardSummaryResolver: ResolveFn<DashboardSummary> = () => {
  const tasksService = inject(TasksService);

  return {
    total: tasksService.total(),
    completed: tasksService.completed(),
    remainingEstimate: tasksService.remainingEstimate(),
  };
};
