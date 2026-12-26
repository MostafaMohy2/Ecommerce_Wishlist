import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { AuthProvider } from '../../../../lib/core/context/AuthContext';
import { LocalStorage } from '../../../../lib/core/local/LocalStorage';
import { Toaster } from '../../../../lib/core/utils/Toaster';
import { AuthApiClient } from '../../../../lib/features/auth/api/AuthApiClient';
import { useLogin } from '../../../../lib/features/auth/hooks/useLogin';

describe('useLogin', () => {
  let latest: ReturnType<typeof useLogin>;

  function Consumer() {
    latest = useLogin();
    return null;
  }

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(LocalStorage, 'getToken').mockResolvedValue(null);
  });

  async function mount() {
    await act(async () => {
      ReactTestRenderer.create(
        <AuthProvider>
          <Consumer />
        </AuthProvider>,
      );
    });
  }

  it('starts empty and blocks submit with inline validation errors', async () => {
    await mount();
    expect(latest.email).toBe('');
    expect(latest.password).toBe('');

    let ok = true;
    await act(async () => {
      ok = await latest.submit();
    });
    expect(ok).toBe(false);
    expect(latest.emailError).toBeTruthy();
    expect(latest.passwordError).toBeTruthy();
  });

  it('calls loginUser, persists token, and shows success toast', async () => {
    jest.spyOn(AuthApiClient, 'loginUser').mockResolvedValueOnce({
      token: 'jwt-valid',
    });
    const setTokenSpy = jest.spyOn(LocalStorage, 'setToken');
    const toastSpy = jest.spyOn(Toaster, 'showSuccess');

    await mount();
    act(() => {
      latest.handleEmailChange('user@example.com');
      latest.handlePasswordChange('secret123');
    });

    let ok = false;
    await act(async () => {
      ok = await latest.submit();
    });
    expect(ok).toBe(true);
    expect(setTokenSpy).toHaveBeenCalledWith('jwt-valid');
    expect(toastSpy).toHaveBeenCalled();
  });
});
