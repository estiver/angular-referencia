import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TasksService } from '../../core/tasks.service';
import { StudyTask, TaskStatus } from '../../models/task';
import { StatusLabelPipe } from '../../shared/status-label.pipe';
import { StatusToneDirective } from '../../shared/status-tone.directive';

@Component({
  selector: 'app-tasks',
  imports: [ReactiveFormsModule, StatusLabelPipe, StatusToneDirective],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  private readonly formBuilder = inject(FormBuilder);
  private readonly tasksService = inject(TasksService);

  protected readonly statuses: TaskStatus[] = ['todo', 'doing', 'done'];
  protected readonly filter = signal<TaskStatus | 'all'>('all');
  protected readonly tasks = this.tasksService.tasks;
  protected readonly filteredTasks = computed(() => {
    const selected = this.filter();
    return selected === 'all'
      ? this.tasks()
      : this.tasks().filter((task) => task.status === selected);
  });

  protected readonly taskForm = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    concept: ['Componentes', Validators.required],
    estimate: [1, [Validators.required, Validators.min(1), Validators.max(24)]],
  });

  protected addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.tasksService.addTask(this.taskForm.getRawValue());
    this.taskForm.reset({
      title: '',
      concept: 'Componentes',
      estimate: 1,
    });
  }

  protected updateStatus(task: StudyTask, status: TaskStatus): void {
    this.tasksService.updateStatus(task.id, status);
  }

  protected removeTask(task: StudyTask): void {
    this.tasksService.removeTask(task.id);
  }
}
