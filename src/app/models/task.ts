export type TaskStatus = 'todo' | 'doing' | 'done';

export interface StudyTask {
  id: number;
  title: string;
  concept: string;
  status: TaskStatus;
  estimate: number;
}
