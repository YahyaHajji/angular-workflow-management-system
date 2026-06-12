import { Component, Input, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HasRoleDirective } from '../../directives/has-role.directive';
import { AuthService } from '../../../core/services/auth.service';
import { LoggerService } from '../../../core/services/logger.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, HasRoleDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})


export class NavbarComponent {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly logger = inject(LoggerService);

  // [CONCEPT: @Input / @Output] Receives the shell title from App for parent-child communication.
  @Input() title = 'workflow-management-system';

  // [CONCEPT: Programmatic navigation Router.navigate()] Sends the user to the create-task flow from the nav action.
  createTask(): void {
    void this.router.navigate(['/tasks/new']);
  }

  logout(): void {
    this.logger.log('User logged out from navigation');
    this.auth.logout();
  }
}
