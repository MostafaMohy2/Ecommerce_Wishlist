import React from 'react';
import { StyleSheet, View } from 'react-native';
import { t } from '../../l10n/i18n';
import { AppRadii, AppSpacing } from '../../theme/AppTheme';
import { ShimmerBox } from './ShimmerBox';

interface RowShimmerProps {
  readonly height?: number;
  readonly count?: number;
  readonly borderRadius?: number;
  readonly testID?: string;
}

export function RowShimmer({
  height = 114,
  count = 4,
  borderRadius = AppRadii.lg,
  testID = 'shimmer.row',
}: RowShimmerProps) {
  return (
    <View
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={t('common.loading')}
      style={styles.container}
    >
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerBox
          key={`row-shimmer-${index}`}
          height={height}
          borderRadius={borderRadius}
          style={styles.row}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: AppSpacing.screenGutter,
    paddingTop: AppSpacing.sm,
  },
  row: {
    marginBottom: AppSpacing.md,
  },
});
