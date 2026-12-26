import { apiClient } from '../../../../lib/core/network/ApiClient';
import { AuthApiClient } from '../../../../lib/features/auth/api/AuthApiClient';

describe('AuthApiClient', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('posts signin payload to /api/v1/auth/signin', async () => {
    const postSpy = jest
      .spyOn(apiClient, 'post')
      .mockResolvedValueOnce({ data: { token: 'jwt-1' } });
    const res = await AuthApiClient.loginUser({
      email: 'a@b.com',
      password: 'secret',
    });
    expect(postSpy).toHaveBeenCalledWith('/api/v1/auth/signin', {
      email: 'a@b.com',
      password: 'secret',
    });
    expect(res.token).toBe('jwt-1');
  });

  it('posts signup payload to /api/v1/auth/signup', async () => {
    const postSpy = jest
      .spyOn(apiClient, 'post')
      .mockResolvedValueOnce({ data: { token: 'jwt-2' } });
    const payload = {
      name: 'Ali',
      email: 'a@b.com',
      password: 'secret',
      rePassword: 'secret',
      phone: '01012345678',
    };
    const res = await AuthApiClient.registerUser(payload);
    expect(postSpy).toHaveBeenCalledWith('/api/v1/auth/signup', payload);
    expect(res.token).toBe('jwt-2');
  });
});
