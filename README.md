# Enterprise Task and Workflow Management System

An Angular 21 single-page application for managing team tasks through dashboards, search, forms, detail views, comments, and a Kanban board. The project is also a broad Angular and TypeScript curriculum demonstration, with each major concept mapped in the source.

## Features

- Demo authentication with route protection and an HTTP auth interceptor.
- Dashboard with task statistics and reusable stat cards.
- Kanban board organized by task status.
- Task creation, editing, validation, details, comments, filtering, and search.
- Role-aware UI behavior and overdue-task highlighting.
- Signals and computed state with local storage persistence.
- RxJS workflows and examples of modern Promise APIs.
- Lazy routes, page titles, redirects, and a custom 404 page.
- Responsive SCSS interface built from standalone and NgModule components.

The app uses `public/data.json` as a local data source, so no backend server is required. Authentication is intentionally simulated for demonstration purposes.

## Screenshots

### Dashboard

![Workflow dashboard with task statistics and featured task](docs/screenshots/dashboard.png)

### Kanban Board

![Kanban board with task status columns](docs/screenshots/kanban-board.png)

### Task Details

![Task detail view with comments and activity](docs/screenshots/task-detail.png)

### Login

![Workflow management demo login](docs/screenshots/login.png)

## Requirements

- Node.js 20.19+ or a version supported by Angular 21
- npm 11+

## Setup

```bash
npm install
npm start
```

Open `http://localhost:4200`.

Demo credentials:

```text
Email: admin@example.com
Password: admin123
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Angular development server |
| `npm run build` | Create a development build |
| `npm run build:prod` | Create an optimized production build |
| `npm test` | Run the Vitest test suite |
| `npm run watch` | Rebuild when source files change |

## Main Routes

| Route | Screen |
| --- | --- |
| `/login` | Demo sign-in |
| `/dashboard` | Workflow statistics |
| `/tasks/board` | Kanban board |
| `/tasks/new` | Create a task |
| `/tasks/:id/edit` | Edit a task |
| `/task/:id` | Task details and comments |

## Architecture

```text
src/app/
|-- core/       Guards, interceptor, services, and validators
|-- features/   Authentication, dashboard, tasks, and 404 pages
|-- models/     Typed domain and API models
|-- shared/     Reusable components, directives, pipes, and module
`-- app.routes.ts
```

## Angular Concepts Demonstrated

- Standalone components and NgModules
- Lazy routing, guards, interceptors, and dependency injection
- Signals, computed values, effects, and readonly state
- Reactive and template-driven forms with custom validators
- RxJS operators including `map`, `switchMap`, `debounceTime`, `catchError`, and `forkJoin`
- Inputs, outputs, content projection, view queries, and lifecycle hooks
- Custom directives and pipes
- TypeScript unions, intersections, enums, aliases, and generics

See [PROJECT_MAP.md](PROJECT_MAP.md) for the complete source map and `guide.md` for the project guide. Relevant implementations are also marked with `// [CONCEPT: ...]` comments.
