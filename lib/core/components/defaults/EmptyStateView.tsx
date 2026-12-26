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
import { AppButton } from '../AppButton';

interface EmptyStateViewProps {
  readonly icon: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
  readonly compact?: boolean;
  readonly testID?: string;
}

export function EmptyStateView({
  icon,
  title,
  subtitle,
  actionLabel,
  onAction,
  compact = false,
  testID = 'emptyStateView',
}: EmptyStateViewProps) {
  return (
    <View
      testID={testID}
      style={[styles.container, compact && styles.compactContainer]}
    >
      <Ionicons
        name={icon}
        size={AppIconSizes.emptyState}
        color={AppColors.primary}
        style={styles.icon}
      />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {actionLabel && onAction ? (
        <AppButton
          title={actionLabel}
          onPress={onAction}
          variant="primary"
          fullWidth={false}
          testID={`${testID}.action`}
          accessibilityLabel={actionLabel || t('common.retry')}
          style={styles.action}
        />
      ) : null}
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
  subtitle: {
    ...AppTypography.bodyMedium,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: AppSpacing.lg,
  },
  action: {
    paddingHorizontal: AppSpacing.xl,
  },
});
