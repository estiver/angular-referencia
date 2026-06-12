import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TasksService } from '../../core/tasks.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly tasksService = inject(TasksService);

  protected readonly total = this.tasksService.total;
  protected readonly completed = this.tasksService.completed;
  protected readonly remainingEstimate = this.tasksService.remainingEstimate;
  protected readonly progress = computed(() =>
    this.total() === 0 ? 0 : Math.round((this.completed() / this.total()) * 100),
  );
}
