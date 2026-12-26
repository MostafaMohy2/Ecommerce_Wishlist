import { ar, en, t } from '../../../lib/core/l10n/i18n';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      keys.push(...collectKeys(value as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe('i18n', () => {
  it('maintains 100% EN/AR key parity', () => {
    const enKeys = collectKeys(en as Record<string, unknown>);
    const arKeys = collectKeys(ar as Record<string, unknown>);
    expect(arKeys).toEqual(enKeys);
  });

  it('resolves EN and AR keys with interpolation', () => {
    expect(t('common.cartWithCount', { count: 3 }, 'en')).toBe(
      'Shopping cart, 3 items',
    );
    expect(t('common.cartWithCount', { count: 3 }, 'ar')).toBe(
      'سلة التسوق، 3 عناصر',
    );
  });

  it('keeps unknown interpolation placeholder intact', () => {
    expect(t('home.review', {}, 'en')).toBe('Review ({{rating}})');
  });
});
