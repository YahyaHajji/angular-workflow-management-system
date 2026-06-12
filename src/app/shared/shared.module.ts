import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CardShellComponent } from './components/card-shell/card-shell.component';
import { LoadingStateComponent } from './components/loading-state/loading-state.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { HasRoleDirective } from './directives/has-role.directive';
import { HighlightOverdueDirective } from './directives/highlight-overdue.directive';
import { FilterByStatusPipe } from './pipes/filter-by-status.pipe';
import { TaskStatusLabelPipe } from './pipes/task-status-label.pipe';
import { DueDatePipe } from './pipes/due-date.pipe';

@NgModule({
  // [CONCEPT: NgModules] Bundles reusable standalone building blocks for feature modules.
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    CardShellComponent,
    LoadingStateComponent,
    StatCardComponent,
    HasRoleDirective,
    HighlightOverdueDirective,
    FilterByStatusPipe,
    TaskStatusLabelPipe,
    DueDatePipe,
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    CardShellComponent,
    LoadingStateComponent,
    StatCardComponent,
    HasRoleDirective,
    HighlightOverdueDirective,
    FilterByStatusPipe,
    TaskStatusLabelPipe,
    DueDatePipe,
  ],
})
export class SharedModule {}
