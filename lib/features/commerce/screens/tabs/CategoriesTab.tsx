import React from 'react';
import { StyleSheet, View } from 'react-native';
import { EmptyStateView } from '../../../../core/components/defaults/EmptyStateView';
import { t } from '../../../../core/l10n/i18n';
import { AppColors } from '../../../../core/theme/AppTheme';

export function CategoriesTab() {
  return (
    <View style={styles.container}>
      <EmptyStateView
        icon="grid-outline"
        title={t('categories.placeholderTitle')}
        subtitle={t('categories.placeholderSubtitle')}
        testID="categories.placeholder"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
});
