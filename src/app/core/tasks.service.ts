import { computed, Injectable, signal } from '@angular/core';
import { StudyTask, TaskStatus } from '../models/task';

const INITIAL_TASKS: StudyTask[] = [
  {
    id: 1,
    title: 'Criar componentes standalone',
    concept: 'Componentes',
    status: 'done',
    estimate: 2,
  },
  {
    id: 2,
    title: 'Configurar rotas com lazy loading',
    concept: 'Router',
    status: 'doing',
    estimate: 3,
  },
  {
    id: 3,
    title: 'Validar formulario reativo',
    concept: 'Forms',
    status: 'todo',
    estimate: 2,
  },
];

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly tasksState = signal<StudyTask[]>(INITIAL_TASKS);

  readonly tasks = this.tasksState.asReadonly();
  readonly total = computed(() => this.tasks().length);
  readonly completed = computed(
    () => this.tasks().filter((task) => task.status === 'done').length,
  );
  readonly remainingEstimate = computed(() =>
    this.tasks()
      .filter((task) => task.status !== 'done')
      .reduce((sum, task) => sum + task.estimate, 0),
  );

  addTask(task: Omit<StudyTask, 'id' | 'status'>): void {
    const nextId = Math.max(0, ...this.tasks().map((item) => item.id)) + 1;
    this.tasksState.update((tasks) => [
      ...tasks,
      {
        ...task,
        id: nextId,
        status: 'todo',
      },
    ]);
  }

  updateStatus(id: number, status: TaskStatus): void {
    this.tasksState.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }

  removeTask(id: number): void {
    this.tasksState.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
