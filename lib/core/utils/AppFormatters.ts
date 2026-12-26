import { getActiveLocale, type SupportedLocale } from '../l10n/i18n';

export const AppFormatters = {
  formatCurrency(
    amount: number,
    currency: 'EGP' = 'EGP',
    locale: SupportedLocale = getActiveLocale(),
  ): string {
    const safeAmount = Number.isFinite(amount) ? amount : 0;
    try {
      return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(safeAmount);
    } catch {
      const formatted = safeAmount.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      });
      return `${currency} ${formatted}`;
    }
  },

  formatRating(
    rating: number,
    locale: SupportedLocale = getActiveLocale(),
  ): string {
    const safeRating = Number.isFinite(rating) ? rating : 0;
    try {
      return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(safeRating);
    } catch {
      return safeRating.toFixed(1);
    }
  },

  formatBadgeCount(count: number): string {
    if (!Number.isFinite(count) || count <= 0) {
      return '';
    }
    return count > 99 ? '99+' : String(Math.floor(count));
  },
};
