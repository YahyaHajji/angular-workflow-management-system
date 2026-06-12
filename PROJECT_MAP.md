[TECH_STACK]

Current date verified by shell: 2026-05-29 14:04:40 +01:00

| Technology       |  Version | Decision                                                                                   |
| ---------------- | -------: | ------------------------------------------------------------------------------------------ |
| Angular          |  21.2.15 | Use latest stable Angular core confirmed from npm                                          |
| Angular CLI      |  21.2.13 | Use latest stable CLI confirmed from npm                                                   |
| Angular Material |  21.2.13 | Checked, not used; plain CSS keeps scope focused                                           |
| TypeScript       |    5.9.3 | Use latest Angular-compatible 5.x; reject 6.0.3 because Angular 21 requires >=5.9.0 <6.0.0 |
| RxJS             |    7.8.2 | Use                                                                                        |
| zone.js          |   0.16.2 | Use                                                                                        |
| Node.js          | v22.16.0 | Use; compatible with Angular 21 Node requirement                                           |
| UI library       |     none | Keep exam focused on Angular concepts                                                      |

Current Angular syntax decisions:

| Area                         | Current choice                                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Control flow                 | Use Angular 17+ `@if`, `@for`, `@switch` as primary syntax                                                        |
| Legacy structural directives | Also use `*ngIf`, `*ngFor`, `*ngSwitch` intentionally because the curriculum requires them                        |
| Dependency injection         | Prefer `inject()` in guards, interceptors, and services; use constructor DI selectively to demonstrate classic DI |
| Routing                      | Use standalone route config plus lazy `loadComponent` and `loadChildren`                                          |
| Interceptors                 | Use functional HTTP interceptor style                                                                             |
| Guards                       | Use functional `CanActivateFn` style                                                                              |
| Signals                      | Use `signal`, `.set`, `.update`, `computed`, `effect`, and `.asReadonly()` in shared services                     |
| Production build flag        | Use `ng build --configuration production`; Angular 21 rejects deprecated `--prod`                                 |

UI system after visual redesign:

| Area                              | Decision                                                                                                                                                                                                                                                                                           |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme                             | Dark mode only, implemented with global CSS tokens in `src/styles.scss`                                                                                                                                                                                                                            |
| Visual direction                  | Apple-inspired calm spacing and Notion-inspired low-noise productivity surfaces                                                                                                                                                                                                                    |
| Typography                        | Inter/system UI stack with strong hierarchy and readable line height                                                                                                                                                                                                                               |
| Surfaces                          | Layered translucent dark panels, subtle borders, restrained shadows, soft radii                                                                                                                                                                                                                    |
| Interaction states                | Premium hover, focus-visible rings, active nav states, disabled states, validation states                                                                                                                                                                                                          |
| Reusable styling strategy         | Global CSS custom properties for colors, elevation, radii, focus rings, and shared scrollbars                                                                                                                                                                                                      |
| UI dependencies                   | None added; no Angular Material, Tailwind, Bootstrap, or heavy UI framework                                                                                                                                                                                                                        |
| Visual-only TypeScript adjustment | `RouterLinkActive` imported in `navbar.component.ts` only to expose active navigation styling                                                                                                                                                                                                      |
| UX improvements                   | Dashboard density, Kanban scanability, form focus/readability, loading/error polish, detail/list hierarchy                                                                                                                                                                                         |
| Surgical fixes                    | Dashboard task summary replaced raw JSON, Kanban reset clears filters, task delete removes cards from board state, task save redirects to Board, task detail loading clears through the detail subscription, nav logout uses AuthService, select options remain readable |
| Regression tests                  | `task-state.service.spec.ts` verifies reset filters, `task-form.component.spec.ts` verifies save redirect to Board, `app.spec.ts` verifies shell nav                                                                                                                                               |

[SYSTEM_FLOW]

1. Guest opens `/`; `app.routes.ts` redirects to `/login`.
2. Guest enters credentials in `LoginComponent`; `AuthService` simulates authentication and stores session state.
3. On success, `LoginComponent` calls `Router.navigate()` to `/dashboard`.
4. `DashboardComponent` displays task statistics from `TaskStateService` computed signals.
5. User navigates with `routerLink` to `/tasks/board`; `TasksModule` is lazy-loaded with `loadChildren`.
6. `TasksLayoutComponent` renders a nested `RouterOutlet` for task child routes.
7. `KanbanBoardComponent` renders grouped task columns and standalone `TaskCardComponent` children.
8. User clicks a task card; app navigates to `/task/:id`.
9. `TaskDetailComponent` reads `ActivatedRoute.paramMap`, loads task details, comments, and activity.
10. `CommentListComponent` displays comments/activity and demonstrates `fetch()` plus async loading/error state.
11. User opens `/tasks/new` to create a task in `TaskFormComponent`.
12. User opens `/tasks/:id/edit` to edit a task in `TaskFormComponent`.
13. `TaskFormComponent` demonstrates reactive forms, validators, async validator, `setValue`, and `patchValue`.
14. Unknown routes render `NotFoundComponent` through wildcard route `path: '**'`.

[ARCHITECTURE]

```text
src/
  main.ts
    Bootstrap the Angular app with bootstrapApplication, provideRouter, provideHttpClient, functional interceptor registration.
    Concepts: standalone bootstrap, RouterModule providers, HttpClient, interceptor registration, DI.

  environments/
    environment.ts
      Development environment flag.
      Concepts: logging strategy, environment.production.
    environment.prod.ts
      Production environment flag.
      Concepts: logging strategy, environment.production.

src/app/
  app.ts
    Root standalone shell component with main layout state.
    Concepts: @Component, standalone component, imports, lifecycle hook.
  app.html
    Navigation shell with RouterOutlet and routerLink.
    Concepts: RouterOutlet, routerLink, interpolation, property binding, event binding, class binding.
  app.scss
    Shell spacing and dark workspace background.
    Concepts: responsive layout, class-based state styling, dark-mode architecture.
  app.routes.ts
    Root route config with redirects, lazy routes, auth guard, wildcard, and dynamic titles.
    Concepts: RouterModule, redirects, pathMatch, loadComponent, loadChildren, CanActivate, dynamic titles, wildcard route.

src/app/models/
  task.model.ts
    Task domain interfaces, TaskStatus enum, Priority enum, filter aliases.
    Concepts: interfaces, enums, type aliases, unions, optional fields.
  user.model.ts
    User, AuthSession, and role models.
    Concepts: interfaces, union types, readonly fields.
  comment.model.ts
    Comment and ActivityEvent models.
    Concepts: interfaces, discriminated unions.
  api.model.ts
    Generic API state and response models.
    Concepts: generics, type aliases, intersections.
  dashboard.model.ts
    Dashboard statistics and status-count models.
    Concepts: interfaces, intersections, readonly properties.

src/app/core/
  services/logger.service.ts
    Non-blocking console logger in development, silent in production.
    Concepts: providedIn: 'root', DI, public methods, private environment checks.
  services/auth.service.ts
    Simulated authentication, readonly session signal, login/logout, persistence.
    Concepts: signals, .set(), computed(), effect(), .asReadonly(), async/await, try/catch, DI.
  services/task.service.ts
    Task CRUD operations using HttpClient against static /data.json.
    Concepts: HttpClient, Observable, map, switchMap, catchError, loading/error state, LoggerService injection.
  services/task-state.service.ts
    Cross-component task state store backed by signals.
    Concepts: signal(), .set(), .update(), computed(), effect(), .asReadonly(), shared service state.
  services/activity.service.ts
    Comments/activity access from static /data.json and async JavaScript examples.
    Concepts: async/await, try/catch, Promise.all, Promise.any, Promise.race, fetch(), LoggerService injection.
  services/comment.service.ts
    Comment and activity REST operations using HttpClient.
    Concepts: HttpClient, forkJoin, catchError, LoggerService injection.
  services/generic-crud.service.ts
    Generic typed CRUD utility for small REST resources.
    Concepts: TypeScript generics, access modifiers, optional/default parameters, HttpClient.
  interceptors/auth-token.interceptor.ts
    Functional interceptor that injects a simulated auth token into HTTP requests.
    Concepts: HTTP interceptor, inject(), HttpRequest clone, arrow function.
  guards/auth.guard.ts
    Functional route guard for protected dashboard/tasks routes.
    Concepts: CanActivate, inject(), Router.navigate(), signals, route protection.
  validators/task.validators.ts
    Custom sync and async validators for task forms.
    Concepts: ValidatorFn, AsyncValidatorFn, FormControl, Observable/Promise validation.

src/app/shared/
  shared.module.ts
    Shared NgModule exporting reusable directives, pipes, and classic Angular imports.
    Concepts: NgModule, FormsModule, CommonModule, declarations/exports.
  components/card-shell/card-shell.component.ts
    Reusable projected card container.
    Concepts: @Component, ContentChild, ng-content, @Input.
  components/card-shell/card-shell.component.html
    Projected header/body/actions slots.
    Concepts: content projection, template variables.
  components/card-shell/card-shell.component.scss
    Reusable framed component styles.
    Concepts: component-scoped styles.
  components/stat-card/stat-card.component.ts
    Standalone dashboard stat tile.
    Concepts: standalone component, @Input, ngOnChanges, built-in pipes.
  components/stat-card/stat-card.component.html
    Displays stat value, label, and metadata.
    Concepts: interpolation, date, currency, uppercase/lowercase pipes.
  components/stat-card/stat-card.component.scss
    Premium dark stat card styling.
    Concepts: class binding targets, reusable design tokens.
  components/loading-state/loading-state.component.ts
    Reusable loading/error/empty wrapper.
    Concepts: @Input, *ngSwitch.
  components/loading-state/loading-state.component.html
    State templates for loading, error, empty, and ready content.
    Concepts: *ngIf, *ngSwitch, ng-content.
  components/loading-state/loading-state.component.scss
    Polished dark loading, empty, and error state styling.
    Concepts: CSS state classes, feedback UI.
  directives/has-role.directive.ts
    Structural directive that shows content only for allowed roles.
    Concepts: custom structural directive, TemplateRef, ViewContainerRef, @Input.
  directives/highlight-overdue.directive.ts
    Attribute directive that styles tasks by priority.
    Concepts: custom attribute directive, HostBinding, ngClass/ngStyle support.
  pipes/task-status-label.pipe.ts
    Converts TaskStatus enum values to readable labels.
    Concepts: custom pipe, PipeTransform.
  pipes/due-date.pipe.ts
    Formats due-date urgency labels.
    Concepts: custom pipe, PipeTransform, date handling.
  pipes/filter-by-status.pipe.ts
    Filters tasks by status.
    Concepts: custom pipe, PipeTransform, array operations.

src/app/features/auth/
  auth.module.ts
    Lazy-loaded auth feature module.
    Concepts: NgModule, FormsModule, RouterModule.
  auth.routes.ts
    Login route with page title.
    Concepts: child routes, dynamic route title.
  login/login.component.ts
    Login component class using template-driven form state.
    Concepts: ngOnInit, FormsModule, [(ngModel)], Router.navigate(), AuthService.
  login/login.component.html
    Login form.
    Concepts: template-driven form, ng-valid, ng-invalid, ng-dirty, ng-touched, event binding.
  login/login.component.scss
    Premium dark login form and validation styles.
    Concepts: CSS states for Angular forms, accessible focus states.

src/app/features/dashboard/
  dashboard.component.ts
    Standalone dashboard route component.
    Concepts: loadComponent, computed signals, ngOnInit, LoggerService injection.
  dashboard.component.html
    Statistics, readable featured task summary, filters, and recent activity preview.
    Concepts: @if, @for, keyvalue, date, uppercase, lowercase, currency pipes.
  dashboard.component.scss
    Dashboard hero, stat grid, featured task card, summary panel, and dark information hierarchy.
    Concepts: responsive bindings/classes, dark-mode dashboard UI.
  components/dashboard.component.ts
    Filter child component for dashboard.
    Concepts: @Input, @Output, EventEmitter, ngOnChanges.
  components/dashboard-filter.component.html
    Filter controls.
    Concepts: property binding, event binding, ngClass, ngStyle.
  components/dashboard-filter.component.scss
    Filter component styles.
    Concepts: class binding targets.

src/app/features/tasks/
  tasks.module.ts
    Lazy-loaded task feature module.
    Concepts: NgModule, ReactiveFormsModule, FormsModule, RouterModule, SharedModule.
  tasks.routes.ts
    Task child routes for board, detail, create, and edit.
    Concepts: child routes, parameterized routes, redirects, dynamic titles.
  pages/tasks-layout.component.ts
    Parent route layout with nested outlet.
    Concepts: RouterOutlet, routerLink, child routing.
  pages/tasks-layout.component.html
    Task feature navigation and nested route host.
    Concepts: routerLink, RouterOutlet, class binding.
  pages/tasks-layout.component.scss
    Task feature layout styles.
    Concepts: route shell styling.
  pages/kanban-board.component.ts
    Kanban board page class.
    Concepts: ngOnInit, ngAfterViewInit, ngOnDestroy, ViewChildren, signals, computed.
  pages/kanban-board.component.html
    Board columns and task cards.
    Concepts: @for, *ngFor, @switch, *ngIf, template variables, event binding.
  pages/kanban-board.component.scss
    Premium productivity board layout with horizontal resilience.
    Concepts: class/style binding targets, enterprise Kanban UX.
  pages/task-detail.component.ts
    Task detail route component.
    Concepts: ActivatedRoute, paramMap, switchMap, catchError, loading/error state.
  pages/task-detail.component.html
    Task details, comments, activity, and projected sections.
    Concepts: @if, @switch, date, json, keyvalue, uppercase, lowercase pipes.
  pages/task-detail.component.scss
    Dark detail panel, metadata grid, and debug payload styling.
    Concepts: conditional class styles, scanable detail hierarchy.
  pages/task-form.component.ts
    Create/edit task form component.
    Concepts: Reactive Forms, FormBuilder, FormGroup, FormControl, Validators, custom ValidatorFn, async validator, setValue, patchValue.
  pages/task-form.component.html
    Task form template.
    Concepts: formControlName, ng-valid, ng-invalid, ng-dirty, ng-touched, @if, event binding.
  pages/task-form.component.scss
    Premium dark reactive form, validation, and button styling.
    Concepts: CSS form states, accessible focus states.
  components/task-card.component.ts
    Standalone task card used by board and dashboard.
    Concepts: standalone component, @Input, @Output, ngOnChanges, EventEmitter.
  components/task-card.component.html
    Compact task card view with status and delete actions.
    Concepts: interpolation, property binding, event binding, class binding, style binding, custom pipe.
  components/task-card.component.scss
    Dark Kanban task card with hover elevation, priority accents, and overdue state.
    Concepts: priority/status class styling, micro-interactions.
  components/task-column.component.ts
    Kanban column wrapper.
    Concepts: @Input, @ViewChild, ng-content, lifecycle hooks.
  components/task-column.component.html
    Projected task list slot.
    Concepts: content projection, template variable.
  components/task-column.component.scss
    Dark Kanban column panel and scroll styling.
    Concepts: responsive column sizing, board scanability.
  components/comment-list.component.ts
    Comments and activity section.
    Concepts: ngOnInit, async/await, fetch, Promise.all, loading/error state.
  components/comment-list.component.html
    Comment and activity display.
    Concepts: @if, @for, date pipe, lowercase pipe.
  components/comment-list.component.scss
    Dark comments/activity panel and list item hierarchy.
    Concepts: list state styling, readable activity feed.
  components/task-search.component.ts
    Search/filter input component.
    Concepts: FormControl, debounceTime, map, ngOnDestroy.
  components/task-search.component.html
    Search input and controls.
    Concepts: reactive form control, event/property binding.
  components/task-search.component.scss
    Dark pill search control styling.
    Concepts: focus and validation states, search UX.

src/app/features/not-found/
  not-found.component.ts
    Standalone 404 route component.
    Concepts: loadComponent, Router.navigate().
  not-found.component.html
    404 screen.
    Concepts: event binding, routerLink.
  not-found.component.scss
    Premium dark 404 recovery panel.
    Concepts: standalone component styles, recovery UX.

db.json
  (Legacy) json-server database file; replaced by public/data.json.
  Concepts: deprecated data file.
public/data.json
  Static local data asset for users, tasks, comments, and activity events.
  Concepts: dev server asset, local data provider.

PROJECT_MAP.md
  Architecture, concept mapping, and execution plan.
  Concepts: planning artifact, scope lock, curriculum traceability.
```

[CONCEPT_COVERAGE_MATRIX]

| Concept                                                                | File(s)                                                                                                                                                        | Status |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Standalone components                                                  | `app.ts`, `dashboard.component.ts`, `task-card.component.ts`, `stat-card.component.ts`, `not-found.component.ts`                                               | DONE   |
| NgModules                                                              | `shared.module.ts`, `auth.module.ts`, `tasks.module.ts`                                                                                                        | DONE   |
| @Component decorator selector/templateUrl/styleUrls/standalone/imports | All component `.ts` files                                                                                                                                      | DONE   |
| ngOnInit                                                               | `login.component.ts`, `dashboard.component.ts`, `kanban-board.component.ts`, `task-detail.component.ts`, `task-form.component.ts`, `comment-list.component.ts` | DONE   |
| ngOnDestroy                                                            | `kanban-board.component.ts`, `task-search.component.ts`, `task-detail.component.ts`                                                                            | DONE   |
| ngAfterViewInit                                                        | `kanban-board.component.ts`                                                                                                                                    | DONE   |
| ngOnChanges                                                            | `dashboard.component.ts`, `task-card.component.ts`, `stat-card.component.ts`                                                                                   | DONE   |
| @Input / @Output                                                       | `task-card.component.ts`, `stat-card.component.ts`, `dashboard.component.ts`, `task-column.component.ts`                                                       | DONE   |
| @ViewChild                                                             | `task-column.component.ts`, `task-form.component.ts`                                                                                                           | DONE   |
| @ViewChildren                                                          | `kanban-board.component.ts`                                                                                                                                    | DONE   |
| @ContentChild                                                          | `card-shell.component.ts`                                                                                                                                      | DONE   |
| Content projection with ng-content                                     | `card-shell.component.html`, `task-column.component.html`, `loading-state.component.html`                                                                      | DONE   |
| Template variables #ref                                                | `kanban-board.component.html`, `task-form.component.html`, `card-shell.component.html`                                                                         | DONE   |
| Interpolation                                                          | All feature templates                                                                                                                                          | DONE   |
| Property binding                                                       | `task-card.component.html`, `login.component.html`, `task-form.component.html`                                                                                 | DONE   |
| Event binding                                                          | `login.component.html`, `kanban-board.component.html`, `task-card.component.html`, `task-form.component.html`                                                  | DONE   |
| Class binding                                                          | `app.html`, `task-card.component.html`, `tasks-layout.component.html`                                                                                          | DONE   |
| Style binding                                                          | `task-card.component.html`, `dashboard-filter.component.html`                                                                                                  | DONE   |
| \*ngIf                                                                 | `loading-state.component.html`, `kanban-board.component.html`                                                                                                  | DONE   |
| \*ngFor                                                                | `kanban-board.component.html`, `loading-state.component.html`                                                                                                  | DONE   |
| \*ngSwitch                                                             | `loading-state.component.html`                                                                                                                                 | DONE   |
| @if                                                                    | `dashboard.component.html`, `task-detail.component.html`, `task-form.component.html`                                                                           | DONE   |
| @for                                                                   | `dashboard.component.html`, `kanban-board.component.html`, `comment-list.component.html`                                                                       | DONE   |
| @switch                                                                | `kanban-board.component.html`, `task-detail.component.html`                                                                                                    | DONE   |
| ngClass                                                                | `task-card.component.html`, `dashboard-filter.component.html`, `login.component.html`                                                                          | DONE   |
| ngStyle                                                                | `task-card.component.html`, `dashboard-filter.component.html`, `highlight-overdue.directive.ts`                                                                | DONE   |
| Custom structural directive                                            | `has-role.directive.ts`                                                                                                                                        | DONE   |
| Custom attribute directive                                             | `highlight-overdue.directive.ts`                                                                                                                               | DONE   |
| Custom Pipe implementing PipeTransform                                 | `task-status-label.pipe.ts`, `due-date.pipe.ts`                                                                                                                | DONE   |
| date pipe                                                              | `dashboard.component.html`, `task-detail.component.html`, `comment-list.component.html`                                                                        | DONE   |
| uppercase pipe                                                         | `dashboard.component.html`, `task-card.component.html`                                                                                                         | DONE   |
| lowercase pipe                                                         | `comment-list.component.html`, `task-detail.component.html`                                                                                                    | DONE   |
| currency pipe                                                          | `dashboard.component.html`, `stat-card.component.html`                                                                                                         | DONE   |
| json pipe                                                              | `task-detail.component.html`                                                                                                                                   | DONE   |
| keyvalue pipe                                                          | `dashboard.component.html`, `task-detail.component.html`                                                                                                       | DONE   |
| signal()                                                               | `task-state.service.ts`, `auth.service.ts`                                                                                                                     | DONE   |
| .set()                                                                 | `task-state.service.ts`, `auth.service.ts`                                                                                                                     | DONE   |
| .update()                                                              | `task-state.service.ts`                                                                                                                                        | DONE   |
| computed()                                                             | `task-state.service.ts`, `auth.service.ts`, `dashboard.component.ts`                                                                                           | DONE   |
| effect()                                                               | `task-state.service.ts`, `auth.service.ts`                                                                                                                     | DONE   |
| .asReadonly()                                                          | `task-state.service.ts`, `auth.service.ts`                                                                                                                     | DONE   |
| Signals in shared service                                              | `task-state.service.ts`, `auth.service.ts`                                                                                                                     | DONE   |
| Reactive Forms                                                         | `task-form.component.ts`                                                                                                                                       | DONE   |
| FormBuilder                                                            | `task-form.component.ts`                                                                                                                                       | DONE   |
| FormGroup                                                              | `task-form.component.ts`                                                                                                                                       | DONE   |
| FormControl                                                            | `task-form.component.ts`, `task-search.component.ts`                                                                                                           | DONE   |
| Built-in Validators                                                    | `task-form.component.ts`, `login.component.html`                                                                                                               | DONE   |
| Custom ValidatorFn                                                     | `task.validators.ts`                                                                                                                                           | DONE   |
| Async validator                                                        | `task.validators.ts`, `task-form.component.ts`                                                                                                                 | DONE   |
| Template-driven form                                                   | `login.component.ts`, `login.component.html`, `auth.module.ts`                                                                                                 | DONE   |
| FormsModule + [(ngModel)]                                              | `login.component.html`, `auth.module.ts`                                                                                                                       | DONE   |
| CSS ng-valid/ng-invalid/ng-dirty/ng-touched                            | `login.component.scss`, `task-form.component.scss`                                                                                                             | DONE   |
| setValue                                                               | `task-form.component.ts`                                                                                                                                       | DONE   |
| patchValue                                                             | `task-form.component.ts`                                                                                                                                       | DONE   |
| RouterModule                                                           | `auth.module.ts`, `tasks.module.ts`, `shared.module.ts`                                                                                                        | DONE   |
| RouterOutlet                                                           | `app.html`, `tasks-layout.component.html`                                                                                                                      | DONE   |
| routerLink                                                             | `app.html`, `tasks-layout.component.html`, `not-found.component.html`                                                                                          | DONE   |
| Parameterized routes /task/:id                                         | `app.routes.ts`, `task-detail.component.ts`                                                                                                                    | DONE   |
| ActivatedRoute + paramMap                                              | `task-detail.component.ts`, `task-form.component.ts`                                                                                                           | DONE   |
| Child routes                                                           | `auth.routes.ts`, `tasks.routes.ts`                                                                                                                            | DONE   |
| Redirects + pathMatch                                                  | `app.routes.ts`, `tasks.routes.ts`                                                                                                                             | DONE   |
| Wildcard 404 path '\*\*'                                               | `app.routes.ts`, `not-found.component.ts`                                                                                                                      | DONE   |
| Programmatic navigation Router.navigate()                              | `login.component.ts`, `auth.guard.ts`, `not-found.component.ts`, `task-form.component.ts`                                                                      | DONE   |
| Lazy loading loadComponent                                             | `app.routes.ts`                                                                                                                                                | DONE   |
| Lazy loading loadChildren                                              | `app.routes.ts`, `auth.module.ts`, `tasks.module.ts`                                                                                                           | DONE   |
| Route guard CanActivate                                                | `auth.guard.ts`, `app.routes.ts`                                                                                                                               | DONE   |
| Dynamic page titles                                                    | `app.routes.ts`, `auth.routes.ts`, `tasks.routes.ts`                                                                                                           | DONE   |
| providedIn: 'root' services                                            | All services in `src/app/core/services`                                                                                                                        | DONE   |
| UI logic in components, business logic in services                     | Feature components + core services                                                                                                                             | DONE   |
| HTTP via HttpClient                                                    | `task.service.ts`, `generic-crud.service.ts`                                                                                                                   | DONE   |
| HTTP Interceptor token injection                                       | `auth-token.interceptor.ts`                                                                                                                                    | DONE   |
| async/await with try/catch                                             | `activity.service.ts`, `task-form.component.ts`, `auth.service.ts`                                                                                             | DONE   |
| Promise.all                                                            | `activity.service.ts`                                                                                                                                          | DONE   |
| Promise.any                                                            | `activity.service.ts`                                                                                                                                          | DONE   |
| Promise.race                                                           | `activity.service.ts`                                                                                                                                          | DONE   |
| fetch()                                                                | `activity.service.ts`                                                                                                                                          | DONE   |
| RxJS map                                                               | `task.service.ts`, `task-search.component.ts`                                                                                                                  | DONE   |
| RxJS switchMap                                                         | `task-detail.component.ts`, `task.service.ts`                                                                                                                  | DONE   |
| RxJS debounceTime                                                      | `task-search.component.ts`                                                                                                                                     | DONE   |
| RxJS catchError                                                        | `task.service.ts`, `task-detail.component.ts`                                                                                                                  | DONE   |
| Loading state management                                               | `loading-state.component.ts`, `task-state.service.ts`, `task.service.ts`                                                                                       | DONE   |
| Error state management                                                 | `loading-state.component.ts`, `task.service.ts`, `activity.service.ts`                                                                                         | DONE   |
| Interfaces for data models                                             | `task.model.ts`, `user.model.ts`, `comment.model.ts`, `api.model.ts`, `dashboard.model.ts`                                                                     | DONE   |
| Type unions                                                            | `task.model.ts`, `user.model.ts`, `comment.model.ts`                                                                                                           | DONE   |
| Intersections                                                          | `api.model.ts`, `dashboard.model.ts`                                                                                                                           | DONE   |
| Enums                                                                  | `task.model.ts`                                                                                                                                                | DONE   |
| Type aliases                                                           | `task.model.ts`, `api.model.ts`                                                                                                                                | DONE   |
| Generics                                                               | `generic-crud.service.ts`, `api.model.ts`                                                                                                                      | DONE   |
| public/private/protected access modifiers                              | Services and components, especially `generic-crud.service.ts` and `task.service.ts`                                                                            | DONE   |
| readonly properties                                                    | Models and services                                                                                                                                            | DONE   |
| Optional/default parameters                                            | `generic-crud.service.ts`, `task.service.ts`, filter utilities                                                                                                 | DONE   |
| Arrow functions                                                        | `auth.guard.ts`, `auth-token.interceptor.ts`, RxJS callbacks                                                                                                   | DONE   |
| LoggerService log/warn/error                                           | `logger.service.ts`                                                                                                                                            | DONE   |
| LoggerService used in every service                                    | All files in `src/app/core/services`                                                                                                                           | DONE   |
| No scattered console.log in components                                 | All components                                                                                                                                                 | DONE   |

[ORPHANS & PENDING]

| Issue                                            | File                       | Status                                                                                                                    |
| ------------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `loading` flag stays `true` when API call errors | `task-detail.component.ts` | FIXED - Added `finalize(() => this.loading = false)` inside `switchMap` inner pipe and explicit `subscribe.error` handler |

[MILESTONE_EXECUTION_PLAN]

| Milestone   | Scope                                            |
| ----------- | ------------------------------------------------ |
| Milestone 1 | Project scaffold + routing skeleton              |
| Milestone 2 | Models, services, static data + async data layer |
| Milestone 3 | Signals state layer + dashboard                  |
| Milestone 4 | Kanban board + components + directives + pipes   |
| Milestone 5 | Forms: reactive + template-driven + validation   |
| Milestone 6 | Auth guard + interceptor + route protection      |
| Milestone 7 | RxJS layer + search/filter                       |
| Milestone 8 | Polish, concept gap-fill, final review           |
