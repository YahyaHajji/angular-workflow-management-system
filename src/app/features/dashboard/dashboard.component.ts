import { CurrencyPipe, DatePipe, KeyValuePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { LoadingStateComponent } from '../../shared/components/loading-state/loading-state.component';
import { TaskStateService } from '../../core/services/task-state.service';
import { LoggerService } from '../../core/services/logger.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    StatCardComponent,
    LoadingStateComponent,
    KeyValuePipe,
    LowerCasePipe,
    TitleCasePipe,
    UpperCasePipe,
    DatePipe,
    CurrencyPipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly state = inject(TaskStateService);
  private readonly logger = inject(LoggerService);

  protected readonly stats = this.state.stats;
  protected readonly loading = this.state.loading;
  protected readonly error = this.state.error;
  protected readonly tasks = this.state.tasks;

  // [CONCEPT: computed()] Creates a dashboard-local derived view from shared signal state.
  protected readonly featuredTask = computed(() => this.tasks().at(0) ?? null);

  // [CONCEPT: ngOnInit] Fetches tasks when the dashboard route is activated.
  async ngOnInit(): Promise<void> {
    this.logger.log('Dashboard loading tasks');
    await this.state.load();
  }
}
