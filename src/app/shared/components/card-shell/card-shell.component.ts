import { Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-card-shell',
  standalone: true,
  templateUrl: './card-shell.component.html',
  styleUrl: './card-shell.component.scss',
})
export class CardShellComponent {
  // [CONCEPT: @ContentChild] Reads projected title content when a parent provides it.
  @ContentChild('cardTitle') title?: ElementRef<HTMLElement>;
}
