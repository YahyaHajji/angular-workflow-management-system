import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { LoggerService } from '../../../core/services/logger.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly logger = inject(LoggerService);

  email = 'admin@example.com';
  password = '';
  error: string | null = null;
  loading = false;

  // [CONCEPT: Template-driven form] Handles ngModel-backed login submission.
  async submit(valid: boolean): Promise<void> {
    if (!valid) {
      this.error = 'Enter a valid email and password.';
      return;
    }

    this.loading = true;
    this.error = null;
    try {
      const ok = await this.auth.login(this.email, this.password);
      if (!ok) {
        this.error = 'Invalid credentials.';
      }
    } catch (error) {
      this.logger.error('Login form failed', error);
      this.error = 'Login failed. Make sure json-server is running.';
    } finally {
      this.loading = false;
    }
  }
}
