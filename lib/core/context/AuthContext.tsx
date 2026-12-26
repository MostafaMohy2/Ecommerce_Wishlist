import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { t } from '../l10n/i18n';
import { LocalStorage } from '../local/LocalStorage';
import {
  resetUnauthorizedGuard,
  setUnauthorizedHandler,
} from '../network/ApiClient';
import { Toaster } from '../utils/Toaster';

export interface AuthContextValue {
  readonly token: string | null;
  readonly isHydrating: boolean;
  readonly isAuthenticated: boolean;
  readonly signIn: (token: string) => Promise<void>;
  readonly signOut: (reason?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  readonly children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);

  const signIn = useCallback(async (nextToken: string) => {
    await LocalStorage.setToken(nextToken);
    resetUnauthorizedGuard();
    setToken(nextToken);
  }, []);

  const signOut = useCallback(async (reason?: string) => {
    await LocalStorage.clearToken();
    setToken(null);
    if (reason) {
      Toaster.showError(reason);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    LocalStorage.getToken().then(storedToken => {
      if (mounted) {
        setToken(storedToken);
        setIsHydrating(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => signOut(t('errors.unauthorized')));
    return () => {
      setUnauthorizedHandler(null);
    };
  }, [signOut]);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      isHydrating,
      isAuthenticated: Boolean(token),
      signIn,
      signOut,
    }),
    [token, isHydrating, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
