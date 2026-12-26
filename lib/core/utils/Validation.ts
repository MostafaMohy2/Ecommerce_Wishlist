import { t } from '../l10n/i18n';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EGYPT_PHONE_REGEX = /^01[0125][0-9]{8}$/;

export const Validation = {
  validateEmail(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) {
      return t('auth.errors.emailRequired');
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      return t('auth.errors.emailInvalid');
    }
    return null;
  },

  validatePassword(value: string): string | null {
    if (!value) {
      return t('auth.errors.passwordRequired');
    }
    if (value.length < 6) {
      return t('auth.errors.passwordInvalid');
    }
    return null;
  },

  validateFullName(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) {
      return t('auth.errors.fullNameRequired');
    }
    if (trimmed.length < 3) {
      return t('auth.errors.fullNameInvalid');
    }
    return null;
  },

  validatePhone(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) {
      return t('auth.errors.phoneRequired');
    }
    if (!EGYPT_PHONE_REGEX.test(trimmed)) {
      return t('auth.errors.phoneInvalid');
    }
    return null;
  },
};
