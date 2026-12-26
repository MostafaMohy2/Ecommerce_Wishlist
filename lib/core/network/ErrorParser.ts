import { t } from '../l10n/i18n';
import { isAppError, type AppError } from '../types/AppError';

interface RouteErrorPayload {
  readonly message?: unknown;
  readonly statusMsg?: unknown;
  readonly status?: unknown;
  readonly errors?: { readonly msg?: unknown };
}

interface AxiosLikeError {
  readonly isAxiosError?: boolean;
  readonly code?: string;
  readonly message?: string;
  readonly response?: {
    readonly status?: number;
    readonly data?: unknown;
  };
}

function extractPayloadMessage(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) {
    return undefined;
  }
  const payload = data as RouteErrorPayload;
  if (typeof payload.errors?.msg === 'string' && payload.errors.msg.trim()) {
    return payload.errors.msg;
  }
  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message;
  }
  return undefined;
}

function parseBusinessFail(data: unknown): AppError | null {
  if (typeof data !== 'object' || data === null) {
    return null;
  }
  const payload = data as RouteErrorPayload;
  if (payload.statusMsg === 'fail' || payload.status === 'fail') {
    return {
      kind: 'justMessage',
      message: extractPayloadMessage(data) ?? t('errors.unknown'),
    };
  }
  return null;
}

function parseHttpStatus(status: number, data: unknown): AppError {
  const payloadMessage = extractPayloadMessage(data);
  if (status === 401) {
    return {
      kind: 'loginRequired',
      forceLogout: true,
      message: t('errors.unauthorized'),
    };
  }
  if (status >= 500) {
    return {
      kind: 'server',
      statusCode: status,
      message: payloadMessage ?? t('errors.server'),
    };
  }
  if (payloadMessage) {
    return {
      kind: 'justMessage',
      message: payloadMessage,
    };
  }
  return {
    kind: 'server',
    statusCode: status,
    message: t('errors.server'),
  };
}

export const ErrorParser = {
  parse(error: unknown): AppError {
    if (isAppError(error)) {
      return error;
    }
    const businessFail = parseBusinessFail(error);
    if (businessFail) {
      return businessFail;
    }
    if (typeof error === 'object' && error !== null) {
      const candidate = error as AxiosLikeError;
      if (candidate.code === 'ECONNABORTED') {
        return { kind: 'timeout', message: t('errors.timeout') };
      }
      if (candidate.response && typeof candidate.response.status === 'number') {
        return parseHttpStatus(
          candidate.response.status,
          candidate.response.data,
        );
      }
      if (candidate.isAxiosError && !candidate.response) {
        return { kind: 'network', message: t('errors.network') };
      }
    }
    return {
      kind: 'unknown',
      message: t('errors.unknown'),
      cause: error,
    };
  },
};
