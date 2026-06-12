import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { taskRoutes } from './tasks.routes';
import { TasksLayoutComponent } from './pages/tasks-layout.component';
import { KanbanBoardComponent } from './pages/kanban-board.component';
import { TaskFormComponent } from './pages/task-form.component';
import { SharedModule } from '../../shared/shared.module';
import { TaskCardComponent } from './components/task-card.component';
import { TaskColumnComponent } from './components/task-column.component';
import { TaskSearchComponent } from './components/task-search.component';

@NgModule({
  declarations: [TasksLayoutComponent, KanbanBoardComponent, TaskFormComponent, TaskColumnComponent, TaskSearchComponent],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(taskRoutes), SharedModule, TaskCardComponent],
})
export class TasksModule {}
