export type AppError =
  | { readonly kind: 'network'; readonly message: string }
  | { readonly kind: 'timeout'; readonly message: string }
  | {
      readonly kind: 'parse';
      readonly message: string;
      readonly cause?: unknown;
    }
  | {
      readonly kind: 'server';
      readonly statusCode: number;
      readonly code?: string;
      readonly message: string;
    }
  | {
      readonly kind: 'loginRequired';
      readonly forceLogout: boolean;
      readonly message: string;
    }
  | { readonly kind: 'justMessage'; readonly message: string }
  | {
      readonly kind: 'unknown';
      readonly message: string;
      readonly cause?: unknown;
    };

export function isAppError(value: unknown): value is AppError {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.kind === 'string' && typeof candidate.message === 'string'
  );
}
