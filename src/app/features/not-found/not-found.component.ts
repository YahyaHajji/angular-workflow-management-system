import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  private readonly router = inject(Router);

  // [CONCEPT: Programmatic navigation Router.navigate()] P rovides a recovery action from the 404 screen.
  goHome(): void {
    void this.router.navigate(['/dashboard']);
  }
}
