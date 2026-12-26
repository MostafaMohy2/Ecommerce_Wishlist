import { AppFormatters } from '../../../lib/core/utils/AppFormatters';

describe('AppFormatters', () => {
  it('formats EGP currency for EN and AR', () => {
    const en = AppFormatters.formatCurrency(1500, 'EGP', 'en');
    const ar = AppFormatters.formatCurrency(1500, 'EGP', 'ar');
    expect(en).toMatch(/1,500/);
    expect(ar.length).toBeGreaterThan(0);
  });

  it('formats rating with 1 decimal place', () => {
    expect(AppFormatters.formatRating(4.8, 'en')).toBe('4.8');
    expect(AppFormatters.formatRating(Number.NaN, 'en')).toBe('0.0');
  });

  it('caps badge count at 99+', () => {
    expect(AppFormatters.formatBadgeCount(0)).toBe('');
    expect(AppFormatters.formatBadgeCount(-2)).toBe('');
    expect(AppFormatters.formatBadgeCount(7)).toBe('7');
    expect(AppFormatters.formatBadgeCount(120)).toBe('99+');
  });
});
