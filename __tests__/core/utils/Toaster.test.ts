import { Snackbar } from 'react-native-snackbar';
import { AppColors } from '../../../lib/core/theme/AppColors';
import { Toaster } from '../../../lib/core/utils/Toaster';

describe('Toaster', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('delegates showSuccess, showError, showInfo, showWarning with design tokens', () => {
    Toaster.showSuccess('Saved');
    expect(Snackbar.show).toHaveBeenLastCalledWith(
      expect.objectContaining({
        text: 'Saved',
        backgroundColor: AppColors.success,
        textColor: AppColors.textInverse,
      }),
    );

    Toaster.showError('Failed');
    expect(Snackbar.show).toHaveBeenLastCalledWith(
      expect.objectContaining({
        text: 'Failed',
        backgroundColor: AppColors.error,
      }),
    );

    Toaster.showInfo('Heads up');
    expect(Snackbar.show).toHaveBeenLastCalledWith(
      expect.objectContaining({
        text: 'Heads up',
        backgroundColor: AppColors.primary,
      }),
    );

    Toaster.showWarning('Careful');
    expect(Snackbar.show).toHaveBeenLastCalledWith(
      expect.objectContaining({
        text: 'Careful',
        backgroundColor: AppColors.warning,
      }),
    );
  });
});
