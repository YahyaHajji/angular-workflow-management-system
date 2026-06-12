import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { LoggerService } from './core/services/logger.service';

@Component({
  selector: 'app-root',
  // [CONCEPT: standalone components] Root shell imports standalone dependencies directly.
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})


export class App implements OnInit {
  private readonly logger = inject(LoggerService);

  // [CONCEPT: signal()] Holds the shell title as reactive state for interpolation.
  protected readonly title = signal('workflow-management-system');

  // [CONCEPT: ngOnInit] Logs shell startup through LoggerService.
  ngOnInit(): void {
    this.logger.log('Application shell initialized', { component: 'App' });
  }
}
