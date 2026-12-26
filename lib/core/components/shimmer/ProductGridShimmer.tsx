import React from 'react';
import { StyleSheet, View } from 'react-native';
import { t } from '../../l10n/i18n';
import {
  AppBorderWidths,
  AppColors,
  AppRadii,
  AppSpacing,
} from '../../theme/AppTheme';
import { ShimmerBox } from './ShimmerBox';

interface ProductGridShimmerProps {
  readonly count?: number;
  readonly testID?: string;
}

export function ProductGridShimmer({
  count = 6,
  testID = 'shimmer.productGrid',
}: ProductGridShimmerProps) {
  return (
    <View
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={t('common.loading')}
      style={styles.grid}
    >
      {Array.from({ length: count }).map((_, index) => (
        <View key={`grid-shimmer-${index}`} style={styles.card}>
          <ShimmerBox height={124} borderRadius={AppRadii.md} />
          <View style={styles.content}>
            <ShimmerBox height={14} width="85%" style={styles.line} />
            <ShimmerBox height={12} width="55%" style={styles.line} />
            <ShimmerBox height={14} width="45%" />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: AppSpacing.screenGutter,
    paddingTop: AppSpacing.sm,
  },
  card: {
    width: '47.5%',
    borderRadius: AppRadii.lg,
    borderWidth: AppBorderWidths.thin,
    borderColor: AppColors.borderSubtle,
    backgroundColor: AppColors.surface,
    padding: AppSpacing.cardPaddingCompact,
    marginBottom: AppSpacing.gridGap,
  },
  content: {
    marginTop: AppSpacing.xs,
  },
  line: {
    marginBottom: AppSpacing.xs,
  },
});
