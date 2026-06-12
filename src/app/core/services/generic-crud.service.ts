import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable, catchError, throwError } from 'rxjs';
import { LoggerService } from './logger.service';

export abstract class GenericCrudService<T extends { id: string }> {
  protected constructor(
    protected readonly http: HttpClient,
    protected readonly logger: LoggerService,
    protected readonly endpoint: string,
  ) {}

  // [CONCEPT: Generics] Returns typed collections for any entity with an id.
  public list$(): Observable<T[]> {
    return this.http.get<T[]>(this.endpoint).pipe(
      catchError((error) => {
        this.logger.error(`Failed to load ${this.endpoint}`, error);
        return throwError(() => error);
      }),
    );
  }

  // [CONCEPT: async/await with try/catch] Provides Promise-style access for curriculum async flows.
  public async list(): Promise<T[]> {
    try {
      return await firstValueFrom(this.list$());
    } catch (error) {
      this.logger.error(`Failed to list ${this.endpoint}`, error);
      throw error;
    }
  }

  public async get(id: string): Promise<T> {
    try {
      return await firstValueFrom(this.http.get<T>(`${this.endpoint}/${id}`));
    } catch (error) {
      this.logger.error(`Failed to get ${this.endpoint}/${id}`, error);
      throw error;
    }
  }
}
