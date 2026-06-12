### 1. Components and lifecycle hooks

**Apply**
- `src/app/features/tasks/components/task-card.component.ts` is a `@Component` that receives a `task` with `@Input` and emits `statusChange` with `@Output`.
- The same file implements `OnChanges` and updates border styling in `ngOnChanges()` when the input `task` changes.
- `src/app/features/tasks/pages/kanban-board.component.ts` uses `ngOnInit()`, `ngAfterViewInit()`, and cleanup via `ngOnDestroy()`.

**Break**
- In `task-card.component.ts`, rename `ngOnChanges()` to `onChanges()` or remove the method entirely.
- Also remove `@Input({ required: true })` from `task` or rename the property used in the template.

**Debug**
- The task card still renders, but the priority border color no longer updates when the parent passes a new task or status.
- If `@Input` is missing, Angular may compile with a type warning or the template may stop binding the task value correctly.
- Use the browser console to look for binding warnings or stale UI styling.

**Explain**
- `@Component` registers metadata for Angular to instantiate the class as a UI element.
- `@Input` marks a property as data received from the parent.
- Angular calls `ngOnChanges()` when input-bound properties change, so removing it means the component misses updates.

### 2. Data binding: interpolation, property, event, class, style

**Apply**
- `src/app/features/tasks/components/task-card.component.html` uses interpolation like `{{ task.title }}` and `{{ task.description }}`.
- The same template uses property binding with `[routerLink]`, `[ngClass]`, and `[ngStyle]`.
- `src/app/features/auth/login/login.component.html` uses event binding on the form: `(ngSubmit)="submit(loginForm.valid === true)"`.

**Break**
- Change `{{ task.title }}` to `{{ task.nonexistent }}` or remove the interpolation.
- In `task-card.component.html`, change `[ngStyle]="{ borderLeftColor: borderColor }"` to `[ngStyle]="{ borderLeftColor: missingColor }"`.
- Remove `(change)="move(statusSelect.value)"` from the status `<select>`.

**Debug**
- The title disappears or renders blank when interpolation refers to a missing property.
- The style binding no longer applies the colored border, so cards look generic.
- The status dropdown no longer triggers updates, so changing the status does nothing.

**Explain**
- Interpolation replaces `{{ }}` placeholders with component values.
- Property binding updates DOM element properties from component state.
- Event binding connects DOM events to component methods.
- `ngClass` and `ngStyle` are attribute bindings that dynamically control CSS classes and inline styles.

### 3. Built-in and custom directives

**Apply**
- `src/app/shared/components/loading-state/loading-state.component.html` uses `*ngIf`, `*ngFor`, and `*ngSwitch`.
- `src/app/features/tasks/pages/task-detail.component.html` uses `@if` and `@switch` for modern Angular control flow.
- `src/app/shared/directives/has-role.directive.ts` implements a custom structural directive `appHasRole`.
- `src/app/shared/directives/highlight-overdue.directive.ts` is a custom attribute directive that adds `is-overdue` when a due date is past.

**Break**
- In `loading-state.component.html`, change `*ngIf="state === 'loading'"` to `*ngIf="false"`.
- In `task-card.component.html`, remove `[appHighlightOverdue]="task.dueDate"`.
- In `has-role.directive.ts`, rename the input setter to `set appHasRoleRule(roles: UserRole[])` without updating the template.

**Debug**
- The loading state panel disappears or never shows even while data is fetching.
- Overdue task cards no longer get the `is-overdue` class in DevTools.
- Role-restricted content either never appears or the template reports a directive binding error.

**Explain**
- Structural directives like `*ngIf`, `*ngFor`, and `*ngSwitch` add or remove DOM blocks.
- Attribute directives like `appHighlightOverdue` modify the host element's classes or styles.
- Custom structural directives use `TemplateRef` and `ViewContainerRef` to create or clear embedded views.

### 4. Pipes: built-in and custom

**Apply**
- `src/app/features/tasks/components/task-card.component.html` uses built-in pipes `date` and `uppercase`, plus custom pipes `taskStatusLabel` and `dueDate`.
- `src/app/features/tasks/pages/task-detail.component.html` uses `json`, `keyvalue`, and `lowercase`.
- `src/app/shared/pipes/task-status-label.pipe.ts` and `src/app/shared/pipes/due-date.pipe.ts` implement `PipeTransform`.

**Break**
- Replace `{{ task.status | taskStatusLabel }}` with `{{ task.status }}`.
- Change `{{ task.dueDate | date: 'mediumDate' }}` to `{{ task.dueDate | missingPipe }}`.
- Remove `| lowercase` from a template that expects normalized text.

**Debug**
- The task status appears as raw enum text instead of a friendly label.
- The template throws an error like `The pipe 'missingPipe' could not be found`.
- Dates display as raw ISO strings instead of formatted text.

**Explain**
- Angular pipes take input values and return transformed output for display.
- Built-in pipes format dates, currency, JSON, and key/value pairs.
- Custom pipes encapsulate reusable formatting logic in `transform()`.

### 5. Signals in services

**Apply**
- `src/app/core/services/task-state.service.ts` uses `signal<Task[]>`, `.set()`, `.update()`, `computed()`, `.asReadonly()`, and `effect()`.
- `src/app/core/services/auth.service.ts` uses `signal<AuthSession | null>()`, `computed()` for `isAuthenticated`, and `effect()` to persist session state.

**Break**
- In `task-state.service.ts`, change `readonly tasks = this.tasksSignal.asReadonly();` to `readonly tasks = this.tasksSignal;` and mutate the task signal from outside the service.
- In `auth.service.ts`, comment out the `effect()` that saves session state to `localStorage`.

**Debug**
- Filter settings stop restoring or persisting across reloads.
- The browser storage no longer contains `workflow-session` or filter state.
- State may still update, but the service is no longer protecting reactive changes.

**Explain**
- `signal()` creates reactive state that Angular tracks.
- `.set()` replaces the signal value, while `.update()` mutates it safely.
- `computed()` derives values from signals.
- `effect()` runs whenever its dependent signals change.

### 6. Forms: template-driven, reactive, sync/async validation

**Apply**
- `src/app/features/auth/login/login.component.html` uses a template-driven form with `FormsModule`, `[(ngModel)]`, and `ngForm`.
- `src/app/features/tasks/pages/task-form.component.ts` uses reactive `FormBuilder`, `FormGroup`, `FormControl`, `Validators`, `setValue()`, and `patchValue()`.
- `src/app/core/validators/task.validators.ts` defines `dueDateNotInPast()`, `blockedReasonRequired()`, and `uniqueTitleValidator()`.

**Break**
- In `task-form.component.html`, remove `formControlName="title"` from the title input.
- In `login.component.html`, change `(ngSubmit)="submit(loginForm.valid === true)"` to `(ngSubmit)="submit(loginForm.invalid)"`.
- In `task.validators.ts`, change `blockedReasonRequired()` to always return `{ blockReasonRequired: true }`.

**Debug**
- The reactive form throws `Cannot find control with name: 'title'`.
- The login form validates incorrectly and can block or allow wrong values.
- The task form always displays the blocked reason error.

**Explain**
- Template-driven forms bind template controls directly to component state.
- Reactive forms build an explicit form model in TypeScript.
- Validators compute control validity; async validators return a Promise or Observable.

### 7. Routing: routes, params, guards, lazy loading, wildcard

**Apply**
- `src/app/app.routes.ts` declares redirects, `loadChildren`, `loadComponent`, parameterized `task/:id`, and wildcard `**`.
- `src/app/core/guards/auth.guard.ts` protects routes with `CanActivateFn` and programmatic navigation.
- `src/app/features/tasks/pages/task-detail.component.ts` reads `ActivatedRoute.paramMap`.
- `src/app/features/tasks/pages/tasks-layout.component.html` hosts a nested `<router-outlet />`.

**Break**
- Rename `task/:id` to `task/id` in `app.routes.ts`.
- Remove `canActivate: [authGuard]` from the dashboard route.
- Break the lazy-load import path in `loadChildren`.

**Debug**
- Task detail URLs stop matching the route and display the 404 page.
- The dashboard becomes reachable without logging in.
- The browser console reports a failed chunk load or module import error.

**Explain**
- The router maps URLs to components and modules.
- Guards decide if navigation can continue.
- Lazy loading defers loading feature code until it is needed.
- `ActivatedRoute.paramMap` provides route parameters.

### 8. Services and dependency injection

**Apply**
- `src/app/core/services/auth.service.ts`, `task.service.ts`, `task-state.service.ts`, and `logger.service.ts` use `@Injectable({ providedIn: 'root' })`.
- Components use `inject()` to obtain services instead of constructor injection.
- `src/app/core/interceptors/auth-token.interceptor.ts` injects HTTP-related providers and modifies outgoing requests.

**Break**
- Remove `providedIn: 'root'` from `TaskStateService`.
- Delete the `inject(TaskService)` call from `TaskFormComponent`.
- Change `inject(LoggerService)` to a non-existent token.

**Debug**
- Angular reports `NullInjectorError: No provider for TaskService`.
- Components fail to initialize and navigation may stall.
- The error appears in the console before any page renders.

**Explain**
- Services are resolved by Angular’s dependency injection container.
- `providedIn: 'root'` creates one shared instance for the entire application.
- `inject()` is a modern way to request dependencies inside a class body.

### 9. Async programming: async/await, fetch, Promise combinators

**Apply**
- `src/app/features/tasks/components/comment-list.component.ts` uses `async ngOnChanges()` and `await this.activityService.loadWithFetch(this.taskId)`.
- `src/app/core/services/activity.service.ts` uses `async loadWithFetch()` and `firstValueFrom(this.http.get<LocalData>(this.dataUrl))`.
- `src/app/core/services/auth.service.ts` uses `async login()` and `try/catch`.

**Break**
- Remove `await` from `const data = await this.activityService.loadWithFetch(this.taskId);`.
- Remove `async` from `async ngOnChanges()`.
- Add this standalone Promise combinator example outside the project:

```ts
async function loadMultiple() {
  const urls = ['/data.json', '/data.json'];
  const results = await Promise.all(urls.map((url) => fetch(url).then((r) => r.json())));
  const firstAnswer = await Promise.any(urls.map((url) => fetch(url).then((r) => r.text())));
  const winner = await Promise.race(urls.map((url) => fetch(url)));
  return { results, firstAnswer, winner };
}
```

**Debug**
- The comment list may show a pending Promise instead of actual data.
- The task detail loader may never finish.
- Use DevTools network tab to verify fetch requests and response parsing.

**Explain**
- `async` functions return Promises and `await` pauses until they resolve.
- `try/catch` catches rejected Promises.
- `Promise.all`, `Promise.any`, and `Promise.race` combine multiple async operations differently.

### 10. RxJS operators: map, switchMap, debounceTime, catchError

**Apply**
- `src/app/core/services/task.service.ts` uses `map()`, `switchMap()`, and `catchError()` in observables.
- `src/app/features/tasks/components/task-search.component.ts` uses `debounceTime(300)` and `distinctUntilChanged()`.
- `src/app/features/tasks/pages/task-detail.component.ts` uses `switchMap()` and `catchError()` while subscribing to route params.

**Break**
- Replace `switchMap()` in `task-detail.component.ts` with `map()`.
- Remove `debounceTime(300)` from `task-search.component.ts`.
- Replace `catchError((error) => ...)` with `tap((error) => ...)`.

**Debug**
- The task detail page may display stale data when the URL changes quickly.
- Search emits too often on every keystroke.
- Stream errors are no longer handled and may crash the observable chain.

**Explain**
- `map()` transforms values inside an observable stream.
- `switchMap()` switches to a new inner observable and cancels previous ones.
- `debounceTime()` reduces noisy events from fast inputs.
- `catchError()` recovers from observable errors.

### 11. TypeScript concepts: interfaces, unions, generics, access modifiers

**Apply**
- `src/app/models/task.model.ts`, `user.model.ts`, and `comment.model.ts` define interfaces, unions, enums, optional fields, and readonly properties.
- `src/app/models/api.model.ts` and `src/app/core/services/generic-crud.service.ts` use generics.
- `src/app/features/tasks/components/task-card.component.ts` uses `private` and `protected` modifiers.

**Break**
- In `src/app/models/task.model.ts`, remove the optional `blockReason?` field from `Task`.
- Assign a value to a `readonly` field in a model or service.
- Replace the generic type parameter in `generic-crud.service.ts` with `any`.

**Debug**
- TypeScript compilation fails with missing-property or invalid-assignment errors.
- IDE type checking highlights illegal `readonly` writes.
- Generic safety is lost and the compiler no longer catches type mismatches.

**Explain**
- Interfaces describe object shape and improve consistency.
- Unions and enums restrict allowed values.
- Generics keep code reusable without sacrificing type safety.
- Access modifiers hide internal implementation details.
