import { LocalStorage } from '../../../lib/core/local/LocalStorage';
import {
  apiClient,
  setUnauthorizedHandler,
} from '../../../lib/core/network/ApiClient';
import type { InternalAxiosRequestConfig } from 'axios';

describe('ApiClient interceptors', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setUnauthorizedHandler(null);
  });

  const getRequestFulfilled = () => {
    const handlers = (
      apiClient.interceptors.request as unknown as {
        handlers: Array<{
          fulfilled: (
            cfg: InternalAxiosRequestConfig,
          ) => Promise<InternalAxiosRequestConfig>;
        }>;
      }
    ).handlers;
    return handlers[0].fulfilled;
  };

  const getResponseHandlers = () => {
    const handlers = (
      apiClient.interceptors.response as unknown as {
        handlers: Array<{
          fulfilled: (res: unknown) => unknown;
          rejected: (err: unknown) => Promise<never>;
        }>;
      }
    ).handlers;
    return handlers[0];
  };

  it('attaches token header on protected routes', async () => {
    jest.spyOn(LocalStorage, 'getToken').mockResolvedValueOnce('jwt-abc');
    const cfg = await getRequestFulfilled()({
      url: '/api/v1/wishlist',
      headers: {},
    } as InternalAxiosRequestConfig);
    expect(cfg.headers.token).toBe('jwt-abc');
  });

  it('skips token header on public routes', async () => {
    const getTokenSpy = jest.spyOn(LocalStorage, 'getToken');
    const cfg = await getRequestFulfilled()({
      url: '/api/v1/products',
      headers: {},
    } as InternalAxiosRequestConfig);
    expect(getTokenSpy).not.toHaveBeenCalled();
    expect(cfg.headers.token).toBeUndefined();
  });

  it('rejects 2xx business fail payloads as AppError', async () => {
    const { fulfilled } = getResponseHandlers();
    await expect(
      fulfilled({
        config: { url: '/api/v1/wishlist' },
        data: { statusMsg: 'fail', message: 'Denied' },
      }),
    ).rejects.toEqual({ kind: 'justMessage', message: 'Denied' });
  });

  it('fires unauthorized handler once on concurrent 401 errors', async () => {
    const handler = jest.fn(
      () => new Promise(resolve => setTimeout(() => resolve(undefined), 10)),
    );
    setUnauthorizedHandler(handler as () => Promise<void>);
    const { rejected } = getResponseHandlers();
    const err401 = { isAxiosError: true, response: { status: 401, data: {} } };

    await Promise.allSettled([rejected(err401), rejected(err401)]);
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
