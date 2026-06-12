import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, map } from 'rxjs';
import { User } from '../../models/user.model';
import { LoggerService } from './logger.service';

interface LocalData {
  users: User[];
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly logger = inject(LoggerService);
  private readonly dataUrl = '/data.json';

  public async findByEmail(email: string): Promise<User | undefined> {
    try {
      const data = await firstValueFrom(this.http.get<LocalData>(this.dataUrl));
      return data.users.find((user) => user.email === email);
    } catch (error) {
      this.logger.error('Failed to find user by email', error);
      throw error;
    }
  }
}
