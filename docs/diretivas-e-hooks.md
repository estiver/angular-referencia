# Diretivas e lifecycle hooks no Angular

Este material complementa o `ROADMAP.md` e serve como resumo para entrevista.

## Diretivas

Diretivas permitem adicionar comportamento reutilizavel a elementos do template.

Existem tres categorias importantes:

- Componentes: sao diretivas com template.
- Diretivas atributivas: alteram aparencia ou comportamento de um elemento existente.
- Diretivas estruturais: alteram a estrutura do DOM.

Exemplos comuns:

- `ngClass`: diretiva atributiva.
- `ngStyle`: diretiva atributiva.
- `*ngIf`: diretiva estrutural classica.
- `*ngFor`: diretiva estrutural classica.
- `@if`: controle de fluxo moderno do Angular.
- `@for`: controle de fluxo moderno do Angular.

## Diretiva atributiva no projeto

Arquivo:

- `src/app/shared/status-tone.directive.ts`

Codigo:

```ts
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
```

O que ela faz:

- Recebe um status como `todo`, `doing` ou `done`.
- Calcula uma classe CSS com base nesse status.
- Aplica a classe diretamente no elemento host.

Uso na tela:

```html
<span [appStatusTone]="task.status">
  {{ task.status | statusLabel }}
</span>
```

Esse e um bom caso para diretiva porque o comportamento visual pode ser reutilizado sem criar um componente novo.

## Quando usar uma diretiva

Use uma diretiva atributiva quando voce quer:

- mudar classes, estilos ou atributos de um elemento;
- adicionar comportamento de foco, hover, permissao ou mascaras;
- reutilizar uma regra visual em varios componentes;
- evitar duplicacao de codigo no template.

Use uma diretiva estrutural quando voce quer:

- adicionar ou remover partes do DOM;
- controlar renderizacao com base em permissao;
- criar comportamento parecido com `*ngIf` ou `*ngFor`.

Em Angular moderno, para casos simples, prefira `@if`, `@for` e `@switch` no template.

## Lifecycle hooks

Lifecycle hooks sao metodos chamados pelo Angular em momentos especificos da vida de um componente ou diretiva.

Os principais hooks:

- `ngOnInit`: chamado depois da criacao inicial do componente.
- `ngOnChanges`: chamado quando algum input muda.
- `ngDoCheck`: chamado durante a verificacao de mudancas.
- `ngAfterContentInit`: chamado depois da projecao de conteudo com `ng-content`.
- `ngAfterContentChecked`: chamado apos a checagem do conteudo projetado.
- `ngAfterViewInit`: chamado depois que a view e os filhos foram inicializados.
- `ngAfterViewChecked`: chamado apos a checagem da view.
- `ngOnDestroy`: chamado antes do componente ou diretiva ser destruido.

## Hooks mais cobrados em entrevista

## Exemplo no projeto

Arquivo:

- `src/app/components/lifecycle-demo/lifecycle-demo.ts`

Onde aparece:

- pagina `/conceitos`

Esse componente implementa hooks apenas para estudo e registra logs no console do navegador:

- `constructor`: mostra quando a classe e criada.
- `ngOnChanges`: mostra quando inputs mudam.
- `ngOnInit`: mostra quando o componente inicializa.
- `ngAfterViewInit`: mostra quando a view esta pronta.
- `ngOnDestroy`: mostra quando o componente e destruido ao sair da pagina.

Para testar:

1. Abra `http://127.0.0.1:4200/conceitos`.
2. Abra o console do navegador.
3. Observe os logs do `LifecycleDemo`.
4. Navegue para outra pagina.
5. Veja o log de `ngOnDestroy`.

### ngOnInit

Use para inicializacao que depende do Angular ja ter criado o componente.

Exemplo:

```ts
export class TasksPage implements OnInit {
  ngOnInit(): void {
    console.log('Componente inicializado');
  }
}
```

Em muitos casos modernos, se o dado ja vem de `signal`, `computed`, resolver ou input, talvez voce nao precise de `ngOnInit`.

### ngOnChanges

Use para reagir a mudancas em inputs.

Exemplo classico:

```ts
export class UserCard implements OnChanges {
  @Input() userId!: number;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userId']) {
      console.log('userId mudou', changes['userId'].currentValue);
    }
  }
}
```

Com inputs modernos por signal, muitas reacoes podem ser feitas com `computed` ou `effect`.

### ngAfterViewInit

Use quando precisa acessar a view depois dela existir.

Casos comuns:

- usar `ViewChild`;
- integrar uma biblioteca externa;
- medir tamanho de um elemento;
- focar um campo depois da renderizacao.

Exemplo:

```ts
export class SearchBox implements AfterViewInit {
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  ngAfterViewInit(): void {
    this.searchInput?.nativeElement.focus();
  }
}
```

### ngOnDestroy

Use para limpar recursos.

Casos comuns:

- cancelar subscriptions manuais;
- limpar timers;
- remover listeners;
- encerrar conexoes.

Exemplo:

```ts
export class UserList implements OnDestroy {
  private subscription?: Subscription;

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
```

Em Angular moderno, prefira evitar unsubscribe manual quando possivel:

- use `async` pipe no template;
- use `takeUntilDestroyed`;
- use `signal`, `computed` e `effect` quando fizer sentido.

## Resposta curta para entrevista

Uma boa resposta seria:

> Diretivas servem para aplicar comportamento reutilizavel a elementos. Uso diretivas atributivas quando quero alterar aparencia ou comportamento sem criar um componente novo, e diretivas estruturais quando preciso alterar a arvore do DOM. Sobre hooks, uso `ngOnInit` para inicializacao, `ngOnChanges` para reagir a inputs, `ngAfterViewInit` quando preciso acessar a view com `ViewChild`, e `ngOnDestroy` para limpar resources como subscriptions, timers ou listeners. Em Angular mais recente, tambem considero signals, `effect`, `async` pipe e `takeUntilDestroyed` para reduzir codigo imperativo.

## Perguntas comuns

### Qual a diferenca entre componente e diretiva?

Um componente e uma diretiva com template. Diretivas comuns adicionam comportamento a um elemento existente.

### Qual a diferenca entre diretiva atributiva e estrutural?

A atributiva altera comportamento ou aparencia de um elemento. A estrutural altera a estrutura do DOM, criando ou removendo elementos.

### Quando usar `ngOnInit` em vez do constructor?

Use o constructor para injecao de dependencias e inicializacao simples de campos. Use `ngOnInit` para logica de inicializacao do componente.

### Quando usar `ngOnDestroy`?

Quando o componente criou algum recurso que precisa ser encerrado: subscription manual, timer, listener ou integracao externa.

### Signals substituem hooks?

Nao completamente. Signals reduzem a necessidade de hooks em alguns cenarios de estado e reatividade, mas hooks ainda sao importantes para integracao com view, ciclo de vida e limpeza.
