import { Validation } from '../../../lib/core/utils/Validation';

describe('Validation', () => {
  it('validates email', () => {
    expect(Validation.validateEmail('')).toBe('Email address is required');
    expect(Validation.validateEmail('bad')).toBe('Enter a valid email address');
    expect(Validation.validateEmail('user@example.com')).toBeNull();
  });

  it('validates password', () => {
    expect(Validation.validatePassword('')).toBe('Password is required');
    expect(Validation.validatePassword('12345')).toBe(
      'Password must be at least 6 characters',
    );
    expect(Validation.validatePassword('123456')).toBeNull();
  });

  it('validates full name', () => {
    expect(Validation.validateFullName('  ')).toBe('Full name is required');
    expect(Validation.validateFullName('Al')).toBe(
      'Full name must be at least 3 characters',
    );
    expect(Validation.validateFullName('Ali Hassan')).toBeNull();
  });

  it('validates Egyptian phone number', () => {
    expect(Validation.validatePhone('')).toBe('Mobile number is required');
    expect(Validation.validatePhone('02123456789')).toBe(
      'Enter a valid Egyptian mobile number',
    );
    expect(Validation.validatePhone('01012345678')).toBeNull();
  });
});
