export interface LoginRequest {
  readonly email: string;
  readonly password: string;
}

export interface RegisterRequest {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly rePassword: string;
  readonly phone: string;
}

export interface AuthUser {
  readonly name?: string;
  readonly email?: string;
  readonly role?: string;
}

export interface AuthResponse {
  readonly message?: string;
  readonly statusMsg?: string;
  readonly user?: AuthUser;
  readonly token?: string;
}
