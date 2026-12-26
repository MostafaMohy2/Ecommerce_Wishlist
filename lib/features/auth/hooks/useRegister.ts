import { useCallback, useState } from 'react';
import { useAuth } from '../../../core/context/AuthContext';
import { t } from '../../../core/l10n/i18n';
import { ErrorParser } from '../../../core/network/ErrorParser';
import { Toaster } from '../../../core/utils/Toaster';
import { Validation } from '../../../core/utils/Validation';
import { AuthApiClient } from '../api/AuthApiClient';

export function useRegister() {
  const { signIn } = useAuth();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearError = useCallback((field: string) => {
    setErrors(prev => (prev[field] ? { ...prev, [field]: null } : prev));
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const submit = useCallback(async (): Promise<boolean> => {
    const nextErrors = {
      fullName: Validation.validateFullName(fullName),
      phone: Validation.validatePhone(phone),
      email: Validation.validateEmail(email),
      password: Validation.validatePassword(password),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return false;
    }

    setIsSubmitting(true);
    try {
      const response = await AuthApiClient.registerUser({
        name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
        rePassword: password,
      });
      if (!response.token) {
        Toaster.showError(response.message ?? t('errors.unknown'));
        return false;
      }
      await signIn(response.token);
      Toaster.showSuccess(t('auth.registerSuccess'));
      return true;
    } catch (error) {
      Toaster.showError(ErrorParser.parse(error).message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [email, fullName, password, phone, signIn]);

  return {
    fullName,
    phone,
    email,
    password,
    isPasswordVisible,
    errors,
    isSubmitting,
    setFullName: (value: string) => {
      setFullName(value);
      clearError('fullName');
    },
    setPhone: (value: string) => {
      setPhone(value);
      clearError('phone');
    },
    setEmail: (value: string) => {
      setEmail(value);
      clearError('email');
    },
    setPassword: (value: string) => {
      setPassword(value);
      clearError('password');
    },
    togglePasswordVisibility,
    submit,
  };
}
