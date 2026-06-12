// [CONCEPT: Type unions] Limits application roles to the simulated authorization model.
export type UserRole = 'admin' | 'manager' | 'member';

export interface User {
  readonly id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string;
}

export interface AuthSession {
  user: User;
  token: string;
}
