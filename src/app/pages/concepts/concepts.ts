import { Component } from '@angular/core';
import { ConceptCard } from '../../components/concept-card/concept-card';
import { LifecycleDemo } from '../../components/lifecycle-demo/lifecycle-demo';

@Component({
  selector: 'app-concepts',
  imports: [ConceptCard, LifecycleDemo],
  templateUrl: './concepts.html',
  styleUrl: './concepts.css',
})
export class Concepts {
  protected readonly concepts = [
    {
      area: 'Arquitetura',
      title: 'Standalone components',
      description:
        'Cada tela declara suas proprias dependencias em imports, sem precisar de NgModule.',
    },
    {
      area: 'Estado',
      title: 'Signals e computed',
      description:
        'O service mantem estado com signal e deriva totais com computed para atualizar a UI.',
    },
    {
      area: 'Navegacao',
      title: 'Router moderno',
      description:
        'As rotas usam lazy loading, title, guard e resolver para organizar fluxos.',
    },
    {
      area: 'Formulario',
      title: 'Reactive forms',
      description:
        'A tela de tarefas usa FormGroup, validadores e exibicao condicional de erros.',
    },
    {
      area: 'Template',
      title: 'Control flow',
      description:
        'Os templates usam @for e @if para listas e estados sem diretivas estruturais antigas.',
    },
    {
      area: 'Reuso',
      title: 'Pipe e diretiva',
      description:
        'StatusLabelPipe formata valores e StatusToneDirective aplica classes pelo estado.',
    },
  ];
}
