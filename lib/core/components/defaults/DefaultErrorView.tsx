import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { t } from '../../l10n/i18n';
import {
  AppColors,
  AppIconSizes,
  AppSpacing,
  AppTypography,
} from '../../theme/AppTheme';
import type { AppError } from '../../types/AppError';
import { AppButton } from '../AppButton';

interface DefaultErrorViewProps {
  readonly error: AppError;
  readonly onRetry: () => void;
  readonly title?: string;
  readonly retryLabel?: string;
  readonly compact?: boolean;
  readonly testID?: string;
}

export function DefaultErrorView({
  error,
  onRetry,
  title,
  retryLabel = t('common.retry'),
  compact = false,
  testID = 'defaultErrorView',
}: DefaultErrorViewProps) {
  return (
    <View
      testID={testID}
      style={[styles.container, compact && styles.compactContainer]}
    >
      <Ionicons
        name="alert-circle-outline"
        size={AppIconSizes.emptyState}
        color={AppColors.error}
        style={styles.icon}
      />
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <Text
        testID={`${testID}.message`}
        accessibilityLiveRegion="polite"
        style={styles.message}
      >
        {error.message}
      </Text>
      <AppButton
        title={retryLabel}
        onPress={onRetry}
        variant="primary"
        fullWidth={false}
        testID={`${testID}.retry`}
        accessibilityLabel={retryLabel}
        style={styles.retryButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: AppSpacing.xl,
    paddingVertical: AppSpacing.xxxl,
    backgroundColor: AppColors.surface,
  },
  compactContainer: {
    flex: 0,
    paddingVertical: AppSpacing.xl,
  },
  icon: {
    marginBottom: AppSpacing.md,
  },
  title: {
    ...AppTypography.titleSmall,
    color: AppColors.textPrimary,
    textAlign: 'center',
    marginBottom: AppSpacing.xs,
  },
  message: {
    ...AppTypography.bodyMedium,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: AppSpacing.lg,
  },
  retryButton: {
    paddingHorizontal: AppSpacing.xl,
  },
});
