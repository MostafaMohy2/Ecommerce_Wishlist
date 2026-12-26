import axios, { type InternalAxiosRequestConfig } from 'axios';
import { LocalStorage } from '../local/LocalStorage';
import { AppLogger } from '../logger/AppLogger';
import { ErrorParser } from './ErrorParser';

export const API_BASE_URL = 'https://ecommerce.routemisr.com';
const API_TIMEOUT_MS = 30000;

const PUBLIC_PATHS = [
  '/api/v1/auth/signin',
  '/api/v1/auth/signup',
  '/api/v1/products',
];

type UnauthorizedHandler = () => void | Promise<void>;

let unauthorizedHandler: UnauthorizedHandler | null = null;
let isHandlingUnauthorized = false;

export function setUnauthorizedHandler(
  handler: UnauthorizedHandler | null,
): void {
  unauthorizedHandler = handler;
  if (!handler) {
    isHandlingUnauthorized = false;
  }
}

export function resetUnauthorizedGuard(): void {
  isHandlingUnauthorized = false;
}

function isPublicPath(url?: string): boolean {
  if (!url) {
    return false;
  }
  return PUBLIC_PATHS.some(path => url.includes(path));
}

async function attachTokenHeader(
  config: InternalAxiosRequestConfig,
): Promise<InternalAxiosRequestConfig> {
  if (isPublicPath(config.url)) {
    return config;
  }
  const token = await LocalStorage.getToken();
  if (token) {
    config.headers.token = token;
  }
  return config;
}

function notifyUnauthorized(): void {
  if (!unauthorizedHandler || isHandlingUnauthorized) {
    return;
  }
  isHandlingUnauthorized = true;
  Promise.resolve(unauthorizedHandler()).finally(() => {
    isHandlingUnauthorized = false;
  });
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  async config => {
    const nextConfig = await attachTokenHeader(config);
    AppLogger.d('ApiClient', `-> ${nextConfig.method?.toUpperCase()}`, {
      url: nextConfig.url,
    });
    return nextConfig;
  },
  error => Promise.reject(ErrorParser.parse(error)),
);

apiClient.interceptors.response.use(
  response => {
    const data = response.data as
      | { statusMsg?: unknown; status?: unknown }
      | undefined;
    if (data?.statusMsg === 'fail' || data?.status === 'fail') {
      const appError = ErrorParser.parse(data);
      AppLogger.w('ApiClient', 'business fail', {
        url: response.config.url,
        message: appError.message,
      });
      return Promise.reject(appError);
    }
    return response;
  },
  error => {
    const appError = ErrorParser.parse(error);
    AppLogger.e('ApiClient', 'response error', {
      kind: appError.kind,
      message: appError.message,
    });
    if (appError.kind === 'loginRequired') {
      notifyUnauthorized();
    }
    return Promise.reject(appError);
  },
);
