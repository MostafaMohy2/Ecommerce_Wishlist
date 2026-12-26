import { useCallback, useState } from 'react';
import { useAuth } from '../../../core/context/AuthContext';
import { t } from '../../../core/l10n/i18n';
import { ErrorParser } from '../../../core/network/ErrorParser';
import { Toaster } from '../../../core/utils/Toaster';
import { Validation } from '../../../core/utils/Validation';
import { AuthApiClient } from '../api/AuthApiClient';

export function useLogin() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = useCallback((value: string) => {
    setEmail(value);
    setEmailError(null);
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    setPassword(value);
    setPasswordError(null);
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const submit = useCallback(async (): Promise<boolean> => {
    const nextEmailError = Validation.validateEmail(email);
    const nextPasswordError = Validation.validatePassword(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    if (nextEmailError || nextPasswordError) {
      return false;
    }

    setIsSubmitting(true);
    try {
      const response = await AuthApiClient.loginUser({
        email: email.trim(),
        password,
      });
      if (!response.token) {
        Toaster.showError(response.message ?? t('errors.unknown'));
        return false;
      }
      await signIn(response.token);
      Toaster.showSuccess(t('auth.loginSuccess'));
      return true;
    } catch (error) {
      Toaster.showError(ErrorParser.parse(error).message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [email, password, signIn]);

  return {
    email,
    password,
    isPasswordVisible,
    emailError,
    passwordError,
    isSubmitting,
    handleEmailChange,
    handlePasswordChange,
    togglePasswordVisibility,
    submit,
  };
}
