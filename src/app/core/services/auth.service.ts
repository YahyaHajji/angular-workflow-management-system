import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthSession, User } from '../../models/user.model';
import { LoggerService } from './logger.service';
import { UserService } from './user.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly logger = inject(LoggerService);
  private readonly users = inject(UserService);
  private readonly router = inject(Router);

  // [CONCEPT: signal()] Creates a writable signal holding the current auth session.
  private readonly session = signal<AuthSession | null>(this.restoreSession());
  readonly sessionReadonly = this.session.asReadonly();

  // [CONCEPT: computed()] Derives authentication status from the session signal.
  readonly isAuthenticated = computed(() => !!this.session());
  readonly currentUser = computed(() => this.session()?.user ?? null);

  constructor() {
    // [CONCEPT: effect()] Persists the fake token/session to localStorage as a side effect.
    effect(() => {
      const session = this.session();
      if (session) {
        localStorage.setItem('workflow-token', session.token);
        localStorage.setItem('workflow-session', JSON.stringify(session));
      } else {
        localStorage.removeItem('workflow-token');
        localStorage.removeItem('workflow-session');
      }
    });
  }

  public async login(email: string, password: string): Promise<boolean> {
    try {
      const user = await this.users.findByEmail(email);
      if (!user || user.password !== password) {
        this.logger.warn('Login rejected', { email });
        return false;
      }

      const safeUser: User = { ...user, password: undefined };
      // [CONCEPT: .set()] Replaces the auth session after successful login.
      this.session.set({ user: safeUser, token: `fake-token-${safeUser.id}` });
      await this.router.navigate(['/dashboard']);
      return true;
    } catch (error) {
      this.logger.error('Login failed', error);
      throw error;
    }
  }

  public logout(): void {
    this.session.set(null);
    void this.router.navigate(['/login']);
  }

  private restoreSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem('workflow-session');
      return raw ? (JSON.parse(raw) as AuthSession) : null;
    } catch (error) {
      this.logger?.warn('Stored session could not be parsed', error);
      return null;
    }
  }
}
