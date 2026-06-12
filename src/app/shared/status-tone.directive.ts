import { Directive, HostBinding, input } from '@angular/core';
import { TaskStatus } from '../models/task';

@Directive({
  selector: '[appStatusTone]',
})
export class StatusToneDirective {
  readonly appStatusTone = input.required<TaskStatus>();

  @HostBinding('class')
  get toneClass(): string {
    return `status-pill status-${this.appStatusTone()}`;
  }
}
