import {
  AfterViewInit,
  Component,
  ElementRef,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
  input,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-demo',
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css',
})
export class LifecycleDemo
  implements OnChanges, OnInit, AfterViewInit, OnDestroy
{
  readonly label = input.required<string>();

  @ViewChild('demoBox') private demoBox?: ElementRef<HTMLDivElement>;

  constructor() {
    console.log('[LifecycleDemo] constructor: classe criada');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('[LifecycleDemo] ngOnChanges: inputs alterados', changes);
  }

  ngOnInit(): void {
    console.log('[LifecycleDemo] ngOnInit: componente inicializado');
  }

  ngAfterViewInit(): void {
    console.log(
      '[LifecycleDemo] ngAfterViewInit: view disponivel',
      this.demoBox?.nativeElement,
    );
  }

  ngOnDestroy(): void {
    console.log('[LifecycleDemo] ngOnDestroy: componente destruido');
  }
}
