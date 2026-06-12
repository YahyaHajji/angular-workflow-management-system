import { Component, Input } from '@angular/core';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './loading-state.component.html',
  styleUrl: './loading-state.component.scss',
})
export class LoadingStateComponent {
  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() empty = false;

  // [CONCEPT: *ngSwitch] Drives classic structural state rendering.
  get state(): 'loading' | 'error' | 'empty' | 'ready' {
    if (this.loading) return 'loading';
    if (this.error) return 'error';
    if (this.empty) return 'empty';
    return 'ready';
  }
}
