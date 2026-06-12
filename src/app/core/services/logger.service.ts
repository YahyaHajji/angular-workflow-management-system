import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  // [CONCEPT: providedIn: 'root' services] Logger is a singleton available across the app.
  public log(message: string, context?: unknown): void {
    if (!environment.production) {
      console.info(message, context ?? '');
    }
  }

  public warn(message: string, context?: unknown): void {
    if (!environment.production) {
      console.warn(message, context ?? '');
    }
  }

  public error(message: string, error?: unknown): void {
    if (!environment.production) {
      console.error(message, error ?? '');
    }
  }
}
