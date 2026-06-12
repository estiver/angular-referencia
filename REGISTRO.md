# Registro do que foi feito

Este arquivo resume a criacao e evolucao do projeto Angular de referencia.

## Criacao do projeto

- Criado um projeto Angular funcional no diretorio atual.
- Usado Angular CLI 21 porque o Angular CLI 22 exige Node 22.22.3+ e o ambiente esta com Node 22.22.1.
- Instaladas as dependencias com npm.
- Criado projeto com rotas e CSS.

## Estrutura principal

Arquivos principais criados ou alterados:

- `src/main.ts`
- `src/app/app.config.ts`
- `src/app/app.ts`
- `src/app/app.html`
- `src/app/app.css`
- `src/app/app.routes.ts`
- `src/styles.css`
- `README.md`

## Funcionalidades implementadas

- Layout base com cabecalho, navegacao e `<router-outlet />`.
- Pagina inicial em `/`.
- Pagina de tarefas em `/tarefas`.
- Pagina de conceitos em `/conceitos`.
- Rotas com `loadComponent`.
- Guard simples para rota de tarefas.
- Resolver simples para resumo do painel.

## Conceitos Angular incluidos

- Componentes standalone.
- Router.
- Lazy loading com `loadComponent`.
- Service com injecao de dependencia.
- Estado com `signal`.
- Valores derivados com `computed`.
- Formulario reativo com `ReactiveFormsModule`.
- Validadores com `Validators`.
- Templates com `@if` e `@for`.
- Pipe customizado.
- Diretiva customizada.
- Lifecycle hooks com logs no console.

## Codigo de negocio criado

O dominio escolhido foi uma lista de tarefas de estudo.

Arquivos:

- `src/app/models/task.ts`
- `src/app/core/tasks.service.ts`
- `src/app/pages/tasks/tasks.ts`
- `src/app/pages/tasks/tasks.html`
- `src/app/pages/tasks/tasks.css`

O que foi modelado:

- `StudyTask`
- `TaskStatus`
- titulo da tarefa
- conceito relacionado
- status
- estimativa em horas

## Pipe e diretiva

Arquivos:

- `src/app/shared/status-label.pipe.ts`
- `src/app/shared/status-tone.directive.ts`

Objetivo:

- O pipe transforma status internos em textos amigaveis.
- A diretiva aplica classes CSS com base no status da tarefa.

## Lifecycle hooks

Arquivos:

- `src/app/components/lifecycle-demo/lifecycle-demo.ts`
- `src/app/components/lifecycle-demo/lifecycle-demo.html`
- `src/app/components/lifecycle-demo/lifecycle-demo.css`

Hooks demonstrados:

- `constructor`
- `ngOnChanges`
- `ngOnInit`
- `ngAfterViewInit`
- `ngOnDestroy`

Como testar:

1. Abrir `/conceitos`.
2. Abrir o console do navegador.
3. Observar os logs do componente `LifecycleDemo`.
4. Navegar para outra pagina para ver `ngOnDestroy`.

## Documentacao adicionada

Arquivos:

- `README.md`
- `ROADMAP.md`
- `docs/diretivas-e-hooks.md`

Conteudo documentado:

- Como rodar o projeto.
- Ordem recomendada de estudo.
- Separacao entre framework, negocio, ponte e infraestrutura.
- Fluxo de uma chamada dentro da aplicacao.
- Explicacao de diretivas e lifecycle hooks com foco em entrevista.

## Fluxo atual da aplicacao

Ainda nao existe chamada HTTP externa.

O fluxo atual e:

1. Usuario interage com a tela.
2. Template dispara um evento Angular.
3. Componente recebe o evento.
4. Componente chama o service.
5. Service altera um `signal`.
6. `computed` recalcula valores derivados.
7. Angular atualiza a tela automaticamente.

## Verificacoes feitas

- `npm run build` executado com sucesso apos a criacao inicial.
- `npm run build` executado novamente com sucesso apos adicionar lifecycle hooks.
- Servidor de desenvolvimento iniciado com sucesso em `http://127.0.0.1:4200/` fora do sandbox.

## Pontos ainda nao implementados

Possiveis proximos passos:

- `HttpClient` com API fake.
- `Observable` e operadores RxJS.
- Interceptor HTTP.
- Testes unitarios.
- Testes de componente.
- Persistencia com `localStorage`.
- Pagina de detalhes para tarefa.
- Exemplo de `@Input` e `@Output` classicos.
