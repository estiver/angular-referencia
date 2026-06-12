# Roadmap de estudo do projeto

Este roteiro foi pensado para voce entender o projeto por camadas, comecando pelo fluxo principal da aplicacao e depois entrando nos conceitos do Angular.

## Como diferenciar framework e negocio

Ao ler qualquer arquivo, use esta regra simples:

- Framework Angular: codigo que existe para a aplicacao funcionar como Angular.
- Negocio da aplicacao: codigo que representa o tema deste projeto, neste caso tarefas de estudo e conceitos.
- Ponte entre os dois: codigo que usa recursos do Angular para entregar uma regra do negocio.

Exemplo:

- `@Component`, `@Injectable`, `Routes`, `FormBuilder`, `signal` e `computed` sao recursos do framework.
- `StudyTask`, `TaskStatus`, `title`, `concept`, `estimate` e status como `todo` sao negocio.
- `TasksService` e uma ponte: usa `signal` do Angular para guardar tarefas do negocio.

## Mapa rapido dos arquivos

| Arquivo | Tipo | Por que existe |
| --- | --- | --- |
| `src/main.ts` | Framework | Inicializa a aplicacao Angular. |
| `src/app/app.config.ts` | Framework | Configura provedores globais, como rotas. |
| `src/app/app.routes.ts` | Ponte | Usa o Router do Angular para organizar as telas do negocio. |
| `src/app/app.ts` | Framework | Declara o componente raiz. |
| `src/app/app.html` | Ponte | Define layout geral e pontos de navegacao. |
| `src/app/app.css` | Ponte | Estiliza o layout geral da aplicacao. |
| `src/app/models/task.ts` | Negocio | Define o formato das tarefas de estudo. |
| `src/app/core/tasks.service.ts` | Ponte | Usa estado Angular para manipular tarefas. |
| `src/app/pages/tasks/*` | Ponte | Tela funcional de cadastro, filtro e alteracao de tarefas. |
| `src/app/pages/dashboard/*` | Ponte | Mostra resumo calculado a partir das tarefas. |
| `src/app/pages/concepts/*` | Negocio | Conteudo didatico sobre os conceitos usados. |
| `src/app/shared/status-label.pipe.ts` | Ponte | Usa pipe Angular para exibir status do negocio. |
| `src/app/shared/status-tone.directive.ts` | Ponte | Usa diretiva Angular para estilizar status do negocio. |
| `src/app/components/lifecycle-demo/*` | Framework | Demonstra lifecycle hooks com logs no console. |
| `src/app/core/feature-enabled.guard.ts` | Framework | Exemplo de regra de navegacao usando guard. |
| `src/app/core/dashboard-summary.resolver.ts` | Ponte | Usa resolver Angular para preparar resumo do negocio. |
| `src/app/components/concept-card/*` | Ponte | Componente reutilizavel para exibir conteudo da pagina de conceitos. |
| `angular.json` | Framework | Configuracao do build Angular. |
| `package.json` | Infraestrutura | Scripts e dependencias do projeto. |
| `tsconfig*.json` | Infraestrutura | Configuracao do TypeScript. |

## Fluxo de uma chamada na aplicacao

Neste projeto ainda nao existe chamada HTTP para uma API externa. As chamadas acontecem dentro da propria aplicacao, principalmente entre componente, service e estado em memoria.

O fluxo geral e:

1. Usuario interage com a tela.
2. O template dispara um evento Angular.
3. O componente recebe o evento.
4. O componente chama um metodo do service.
5. O service altera o estado com `signal`.
6. Os `computed` recalculam valores derivados.
7. O Angular atualiza a tela automaticamente.

Exemplo real: adicionar uma tarefa.

1. Usuario preenche o formulario em `/tarefas`.
2. Usuario clica em `Adicionar tarefa`.
3. O template executa `(ngSubmit)="addTask()"`.
4. O metodo `addTask()` em `src/app/pages/tasks/tasks.ts` valida o formulario.
5. Se o formulario estiver valido, o componente chama `this.tasksService.addTask(...)`.
6. O metodo `addTask()` em `src/app/core/tasks.service.ts` adiciona a tarefa no `tasksState`.
7. O signal `tasks` muda.
8. O computed `filteredTasks` na tela recalcula a lista visivel.
9. Os computed `total`, `completed` e `remainingEstimate` no service tambem podem refletir o novo estado.
10. O template atualiza a lista sem recarregar a pagina.

Exemplo real: alterar status de uma tarefa.

1. Usuario muda o select de status em uma tarefa.
2. O template executa `(change)="updateStatus(task, $any($event.target).value)"`.
3. O componente chama `this.tasksService.updateStatus(task.id, status)`.
4. O service substitui a tarefa alterada dentro do signal.
5. Pipes e diretivas recebem o novo valor.
6. `StatusLabelPipe` muda o texto exibido.
7. `StatusToneDirective` muda a classe CSS aplicada.
8. A interface mostra o novo status.

Exemplo real: navegar para uma rota.

1. Usuario clica em um link com `routerLink`.
2. O Router procura a rota em `src/app/app.routes.ts`.
3. Se a rota tiver guard, o Angular executa o guard.
4. Se a rota tiver resolver, o Angular executa o resolver.
5. O Angular carrega o componente da rota com `loadComponent`.
6. O componente renderiza dentro de `<router-outlet />`.

Fluxo caso existisse uma API HTTP:

1. Usuario interage com a tela.
2. Componente chama um service.
3. Service chama `HttpClient`.
4. `HttpClient` retorna um `Observable`.
5. Interceptors podem adicionar token, headers ou tratar erros.
6. O componente consome o resultado com `async` pipe, `subscribe` ou conversao para signal.
7. A tela renderiza sucesso, carregamento ou erro.

Esse fluxo HTTP ainda nao esta implementado. Ele e um bom proximo passo para deixar o projeto mais parecido com uma aplicacao real de entrevista.

## 1. Rode a aplicacao

```bash
npm start
```

Acesse `http://127.0.0.1:4200/`.

Navegue por:

- `/`: painel inicial
- `/tarefas`: exemplo funcional com formulario, estado e lista
- `/conceitos`: mapa dos conceitos usados no codigo

## 2. Entenda a entrada da aplicacao

Arquivos:

- `src/main.ts`
- `src/app/app.config.ts`
- `src/app/app.ts`
- `src/app/app.html`

O que observar:

- `main.ts` inicializa a aplicacao com `bootstrapApplication`.
- `app.config.ts` registra provedores globais, como o router.
- `app.ts` declara o componente raiz standalone.
- `app.html` monta o layout base e exibe as paginas com `<router-outlet />`.

Classificacao:

- Framework: `bootstrapApplication`, `ApplicationConfig`, `provideRouter`, `RouterOutlet`.
- Negocio: os nomes exibidos no menu, como Painel, Tarefas e Conceitos.
- Ponte: o menu usa `routerLink` para levar o usuario ate as telas do negocio.

## 3. Entenda as rotas

Arquivo:

- `src/app/app.routes.ts`

O que observar:

- `loadComponent` carrega paginas sob demanda.
- `title` define o titulo da pagina.
- `canActivate` protege a rota `/tarefas`.
- `resolve` prepara dados antes de abrir o painel.
- `**` redireciona rotas desconhecidas para a pagina inicial.

Classificacao:

- Framework: `Routes`, `loadComponent`, `canActivate`, `resolve`, `redirectTo`.
- Negocio: os caminhos `/tarefas` e `/conceitos`, porque representam telas deste projeto.
- Ponte: a rota junta uma URL do negocio com um componente Angular.

## 4. Estude o estado da aplicacao

Arquivo:

- `src/app/core/tasks.service.ts`

O que observar:

- `signal` guarda a lista de tarefas.
- `asReadonly` expoe o estado sem permitir alteracao direta.
- `computed` cria valores derivados, como total, concluidas e horas restantes.
- Os metodos `addTask`, `updateStatus` e `removeTask` concentram as regras de alteracao.

Classificacao:

- Framework: `@Injectable`, `signal`, `computed`.
- Negocio: tarefa, status, estimativa, total de concluidas e horas restantes.
- Ponte: o service usa recursos reativos do Angular para guardar e alterar dados do negocio.

## 5. Estude a tela de tarefas

Arquivos:

- `src/app/pages/tasks/tasks.ts`
- `src/app/pages/tasks/tasks.html`
- `src/app/pages/tasks/tasks.css`

O que observar:

- `ReactiveFormsModule` habilita formulario reativo.
- `FormBuilder` cria o formulario.
- `Validators` define regras de validacao.
- `@if` mostra mensagens de erro e estado vazio.
- `@for` renderiza listas.
- `filter` e `filteredTasks` demonstram signals com dados filtrados.

Classificacao:

- Framework: `ReactiveFormsModule`, `FormBuilder`, `Validators`, `@if`, `@for`, event binding e property binding.
- Negocio: campos `title`, `concept`, `estimate`, status e filtros de tarefa.
- Ponte: a tela usa formulario Angular para criar uma tarefa do negocio.

Experimentos sugeridos:

- Adicione uma tarefa invalida e veja a validacao.
- Altere o status de uma tarefa e volte ao painel.
- Remova tarefas e observe o resumo atualizar.
- Crie um novo filtro por conceito.

## 6. Estude pipe e diretiva

Arquivos:

- `src/app/shared/status-label.pipe.ts`
- `src/app/shared/status-tone.directive.ts`
- `docs/diretivas-e-hooks.md`

O que observar:

- O pipe transforma valores internos como `todo` em texto amigavel.
- A diretiva aplica classes CSS com base no status da tarefa.
- A tela de tarefas usa os dois juntos para separar exibicao e regra visual.
- O arquivo `docs/diretivas-e-hooks.md` explica diretivas e lifecycle hooks com foco em entrevista.

Classificacao:

- Framework: `@Pipe`, `PipeTransform`, `@Directive`, `HostBinding`, input de diretiva.
- Negocio: os status `todo`, `doing` e `done`.
- Ponte: pipe e diretiva transformam dados do negocio em apresentacao.

## 7. Estude guard e resolver

Arquivos:

- `src/app/core/feature-enabled.guard.ts`
- `src/app/core/dashboard-summary.resolver.ts`

O que observar:

- O guard pode bloquear uma rota e redirecionar para `/`.
- O resolver calcula um resumo antes de ativar a rota inicial.
- Mesmo sendo simples, eles mostram onde colocar regras de navegacao.

Classificacao:

- Framework: `CanActivateFn`, `ResolveFn`, `Router`, `UrlTree`.
- Negocio: decidir se a tela de tarefas esta habilitada; calcular resumo de tarefas.
- Ponte: guard e resolver conectam navegacao Angular com decisoes da aplicacao.

Experimento sugerido:

- Em `app.routes.ts`, troque `enabled: true` para `enabled: false` na rota `/tarefas`.
- Tente acessar `/tarefas` e veja o redirecionamento.
- Depois volte para `enabled: true`.

## 8. Estude componentes reutilizaveis

Arquivo:

- `src/app/components/concept-card/concept-card.ts`
- `src/app/components/lifecycle-demo/lifecycle-demo.ts`

O que observar:

- O componente recebe dados por `input.required`.
- Ele encapsula template e estilos proprios.
- A pagina de conceitos reutiliza esse componente para montar o grid.
- `LifecycleDemo` implementa hooks principais e registra logs no console.

Classificacao:

- Framework: `@Component`, `input.required`, template e styles.
- Negocio: area, titulo e descricao dos conceitos.
- Ponte: componente Angular reutilizavel exibe conteudo do negocio.
- Framework: `OnInit`, `OnChanges`, `AfterViewInit`, `OnDestroy`, `ViewChild`.

## 9. Entenda os modelos

Arquivo:

- `src/app/models/task.ts`

O que observar:

- `TaskStatus` limita os status validos.
- `StudyTask` define o formato de uma tarefa.
- Tipos pequenos ajudam o TypeScript a encontrar erros antes do navegador.

Classificacao:

- Framework: nenhum recurso especifico do Angular.
- Negocio: quase tudo neste arquivo e regra/modelagem da aplicacao.
- Infraestrutura: TypeScript ajuda a validar os tipos em tempo de desenvolvimento.

## 10. Proximos passos para evoluir o projeto

Sugestoes em ordem de dificuldade:

1. Adicionar persistencia no `localStorage`.
2. Criar uma pagina de detalhes para cada tarefa.
3. Adicionar `HttpClient` com uma API fake.
4. Criar testes para `TasksService`.
5. Criar testes de componente para a tela de tarefas.
6. Adicionar interceptors para simular autenticacao.
7. Separar a aplicacao em areas como `core`, `shared` e `features`.
8. Criar uma rota protegida com login simples.

## Ordem recomendada de leitura

1. `README.md`
2. `src/main.ts`
3. `src/app/app.config.ts`
4. `src/app/app.routes.ts`
5. `src/app/app.ts`
6. `src/app/app.html`
7. `src/app/core/tasks.service.ts`
8. `src/app/pages/tasks/tasks.ts`
9. `src/app/pages/tasks/tasks.html`
10. `src/app/shared/status-label.pipe.ts`
11. `src/app/shared/status-tone.directive.ts`
12. `docs/diretivas-e-hooks.md`
13. `src/app/core/feature-enabled.guard.ts`
14. `src/app/core/dashboard-summary.resolver.ts`
15. `src/app/pages/concepts/concepts.ts`
16. `src/app/components/concept-card/concept-card.ts`
17. `src/app/components/lifecycle-demo/lifecycle-demo.ts`

## Como saber que voce entendeu

Voce provavelmente entendeu bem o projeto quando conseguir:

- explicar como uma rota vira uma tela renderizada;
- adicionar uma nova tarefa pelo formulario;
- alterar a regra de calculo do progresso;
- criar um novo status de tarefa;
- adicionar uma nova pagina lazy-loaded;
- criar um pipe simples sem olhar a documentacao;
- explicar a diferenca entre diretiva atributiva, diretiva estrutural e componente;
- dizer quando usaria `ngOnInit`, `ngOnChanges`, `ngAfterViewInit` e `ngOnDestroy`;
- mover uma regra da tela para o service.
