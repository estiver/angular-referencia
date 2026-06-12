import { Component, input } from '@angular/core';

@Component({
  selector: 'app-concept-card',
  template: `
    <article class="concept-card">
      <span>{{ area() }}</span>
      <h3>{{ title() }}</h3>
      <p>{{ description() }}</p>
    </article>
  `,
  styles: `
    .concept-card {
      background: #ffffff;
      border: 1px solid #dfe5ec;
      border-radius: 8px;
      min-height: 150px;
      padding: 18px;
    }

    span {
      color: #b33434;
      display: block;
      font-size: 0.78rem;
      font-weight: 700;
      margin-bottom: 10px;
      text-transform: uppercase;
    }

    h3 {
      font-size: 1rem;
      margin: 0 0 8px;
    }

    p {
      color: #526273;
      line-height: 1.5;
      margin: 0;
    }
  `,
})
export class ConceptCard {
  readonly area = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
