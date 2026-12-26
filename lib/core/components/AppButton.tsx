import React from 'react';
import {
  ActivityIndicator,
  I18nManager,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  AppBorderWidths,
  AppColors,
  AppFontScaling,
  AppIconSizes,
  AppOpacity,
  AppRadii,
  AppSpacing,
  AppTouchTargets,
  AppTypography,
} from '../theme/AppTheme';

export type AppButtonVariant = 'primary' | 'inverse' | 'compact' | 'outline';

export interface AppButtonProps {
  readonly title: string;
  readonly onPress: () => void;
  readonly variant?: AppButtonVariant;
  readonly isLoading?: boolean;
  readonly disabled?: boolean;
  readonly leadingIcon?: string;
  readonly trailingIcon?: string;
  readonly mirrorTrailingIconInRtl?: boolean;
  readonly fullWidth?: boolean;
  readonly accessibilityLabel?: string;
  readonly accessibilityHint?: string;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
}

const VARIANT_CONFIG: Record<
  AppButtonVariant,
  { bg: string; pressedBg: string; text: string; borderColor?: string }
> = {
  primary: {
    bg: AppColors.primary,
    pressedBg: AppColors.primaryPressed,
    text: AppColors.textInverse,
  },
  inverse: {
    bg: AppColors.surface,
    pressedBg: AppColors.surfaceTint,
    text: AppColors.primary,
  },
  compact: {
    bg: AppColors.primary,
    pressedBg: AppColors.primaryPressed,
    text: AppColors.textInverse,
  },
  outline: {
    bg: AppColors.surface,
    pressedBg: AppColors.primaryTint,
    text: AppColors.primary,
    borderColor: AppColors.borderStrong,
  },
};

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  mirrorTrailingIconInRtl = false,
  fullWidth = true,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: AppButtonProps) {
  const isDisabled = disabled || isLoading;
  const config = VARIANT_CONFIG[variant];
  const isCompact = variant === 'compact';

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      disabled={isDisabled}
      hitSlop={isCompact ? AppTouchTargets.hitSlopStandard : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'inverse' && styles.inverse,
        variant === 'primary' && styles.primary,
        variant === 'compact' && styles.compact,
        variant === 'outline' && styles.outline,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: pressed ? config.pressedBg : config.bg,
          borderColor: config.borderColor,
        },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={config.text}
          testID={testID ? `${testID}.spinner` : undefined}
        />
      ) : (
        <>
          {leadingIcon ? (
            <Ionicons
              name={leadingIcon}
              size={isCompact ? AppIconSizes.sm : AppIconSizes.lg}
              color={config.text}
              style={styles.leadingIcon}
            />
          ) : null}
          <Text
            maxFontSizeMultiplier={
              isCompact ? AppFontScaling.cappedCard : undefined
            }
            numberOfLines={1}
            style={[
              isCompact
                ? AppTypography.buttonLabelCompact
                : AppTypography.buttonLabel,
              { color: config.text },
            ]}
          >
            {title}
          </Text>
          {trailingIcon ? (
            <Ionicons
              name={trailingIcon}
              size={isCompact ? AppIconSizes.sm : AppIconSizes.lg}
              color={config.text}
              style={[
                styles.trailingIcon,
                mirrorTrailingIconInRtl &&
                  I18nManager.isRTL &&
                  styles.mirroredIcon,
              ]}
            />
          ) : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: AppSpacing.md,
  },
  primary: {
    minHeight: 52,
    borderRadius: AppRadii.pill,
  },
  inverse: {
    minHeight: 56,
    borderRadius: AppRadii.lg,
  },
  compact: {
    minHeight: 36,
    borderRadius: AppRadii.pill,
    paddingHorizontal: AppSpacing.md,
  },
  outline: {
    minHeight: AppTouchTargets.minSize,
    borderRadius: AppRadii.pill,
    borderWidth: AppBorderWidths.thin,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: AppOpacity.disabled,
  },
  leadingIcon: {
    marginEnd: AppSpacing.xs,
  },
  trailingIcon: {
    marginStart: AppSpacing.xs,
  },
  mirroredIcon: {
    transform: [{ scaleX: -1 }],
  },
});
