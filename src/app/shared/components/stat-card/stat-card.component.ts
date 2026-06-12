import { Component, Input, OnChanges } from '@angular/core';
import { CurrencyPipe, NgClass, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CurrencyPipe, NgClass, UpperCasePipe],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent implements OnChanges {
  // [CONCEPT: @Input / @Output] Receives stat data from DashboardComponent.
  @Input({ required: true }) label = '';
  @Input({ required: true }) value: number | string = 0;
  @Input() tone: 'neutral' | 'good' | 'warn' | 'danger' = 'neutral';
  @Input() currency = false;
  protected compactLabel = '';

  // [CONCEPT: ngOnChanges] Recomputes a compact label whenever parent inputs change.
  ngOnChanges(): void {
    this.compactLabel = this.label.toLowerCase();
  }
}
