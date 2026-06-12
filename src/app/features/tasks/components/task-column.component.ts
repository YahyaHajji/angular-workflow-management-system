import { Component, ContentChild, ElementRef, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'app-task-column',
  standalone: false,
  templateUrl: './task-column.component.html',
  styleUrl: './task-column.component.scss',
})
export class TaskColumnComponent {
  @Input({ required: true }) title = '';

  // [CONCEPT: @ContentChild] Detects projected card content inside the column.
  @ContentChild('projectedCard') projectedCard?: ElementRef<HTMLElement>;

  // [CONCEPT: @ViewChild] Accesses the scroll container to expose a reset method to the board.
  @ViewChild('scrollPanel') private scrollPanel?: ElementRef<HTMLElement>;

  resetScroll(): void {
    this.scrollPanel?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
