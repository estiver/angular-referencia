import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from '../models/task';

const LABELS: Record<TaskStatus, string> = {
  todo: 'A fazer',
  doing: 'Em andamento',
  done: 'Concluida',
};

@Pipe({
  name: 'statusLabel',
})
export class StatusLabelPipe implements PipeTransform {
  transform(status: TaskStatus): string {
    return LABELS[status];
  }
}
