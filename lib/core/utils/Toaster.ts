import { Snackbar } from 'react-native-snackbar';
import { AppColors } from '../theme/AppColors';

function show(message: string, backgroundColor: string): void {
  Snackbar.show({
    text: message,
    duration: Snackbar.LENGTH_SHORT,
    backgroundColor,
    textColor: AppColors.textInverse,
  });
}

export const Toaster = {
  showSuccess(message: string): void {
    show(message, AppColors.success);
  },

  showError(message: string): void {
    show(message, AppColors.error);
  },

  showInfo(message: string): void {
    show(message, AppColors.primary);
  },

  showWarning(message: string): void {
    show(message, AppColors.warning);
  },
};
