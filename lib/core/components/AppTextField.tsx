import React, { type ComponentRef, type RefObject } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type ReturnKeyTypeOptions,
  type TextInputProps,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { t } from '../l10n/i18n';
import {
  AppBorderWidths,
  AppColors,
  AppIconSizes,
  AppRadii,
  AppSpacing,
  AppTouchTargets,
  AppTypography,
} from '../theme/AppTheme';

export interface AppTextFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChangeText: (text: string) => void;
  readonly variant?: 'inverse' | 'outlined';
  readonly placeholder?: string;
  readonly error?: string | null;
  readonly isPassword?: boolean;
  readonly isPasswordVisible?: boolean;
  readonly onTogglePasswordVisibility?: () => void;
  readonly editable?: boolean;
  readonly inputRef?: RefObject<ComponentRef<typeof TextInput> | null>;
  readonly keyboardType?: KeyboardTypeOptions;
  readonly autoCapitalize?: TextInputProps['autoCapitalize'];
  readonly textContentType?: TextInputProps['textContentType'];
  readonly autoComplete?: TextInputProps['autoComplete'];
  readonly returnKeyType?: ReturnKeyTypeOptions;
  readonly onSubmitEditing?: () => void;
  readonly onBlur?: () => void;
  readonly testID?: string;
  readonly trailingActionTestID?: string;
}

export function AppTextField({
  label,
  value,
  onChangeText,
  variant = 'inverse',
  placeholder,
  error,
  isPassword = false,
  isPasswordVisible = false,
  onTogglePasswordVisibility,
  editable = true,
  inputRef,
  keyboardType,
  autoCapitalize = 'none',
  textContentType,
  autoComplete,
  returnKeyType,
  onSubmitEditing,
  onBlur,
  testID,
  trailingActionTestID,
}: AppTextFieldProps) {
  const isInverse = variant === 'inverse';
  const hasError = Boolean(error);

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          isInverse ? styles.inverseLabel : styles.outlinedLabel,
        ]}
      >
        {label}
      </Text>
      <View
        style={[
          styles.inputWrapper,
          isInverse ? styles.inverseInput : styles.outlinedInput,
          hasError &&
            (isInverse
              ? styles.inverseErrorBorder
              : styles.outlinedErrorBorder),
        ]}
      >
        <TextInput
          ref={inputRef}
          testID={testID}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={AppColors.textPlaceholder}
          secureTextEntry={isPassword && !isPasswordVisible}
          editable={editable}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          textContentType={textContentType}
          autoComplete={autoComplete}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onBlur={onBlur}
          accessibilityLabel={label}
          style={styles.input}
        />
        {isPassword && onTogglePasswordVisibility ? (
          <Pressable
            testID={trailingActionTestID}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible
                ? t('auth.hidePassword')
                : t('auth.showPassword')
            }
            hitSlop={AppTouchTargets.hitSlopIcon24}
            onPress={onTogglePasswordVisibility}
            style={styles.trailingAction}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={AppIconSizes.lg}
              color={AppColors.textPlaceholder}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text
          testID={testID ? `${testID}.error` : undefined}
          accessibilityLiveRegion="polite"
          style={[
            styles.errorText,
            isInverse ? styles.inverseErrorText : styles.outlinedErrorText,
          ]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: AppSpacing.md,
  },
  label: {
    ...AppTypography.bodyLarge,
    marginBottom: AppSpacing.xs,
    textAlign: 'auto',
  },
  inverseLabel: {
    color: AppColors.textInverse,
  },
  outlinedLabel: {
    color: AppColors.textPrimary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderRadius: AppRadii.lg,
    paddingHorizontal: AppSpacing.md,
  },
  inverseInput: {
    minHeight: 56,
  },
  outlinedInput: {
    minHeight: 54,
    borderWidth: AppBorderWidths.thin,
    borderColor: AppColors.borderMuted,
  },
  inverseErrorBorder: {
    borderWidth: AppBorderWidths.medium,
    borderColor: AppColors.borderErrorOnPrimary,
  },
  outlinedErrorBorder: {
    borderWidth: AppBorderWidths.medium,
    borderColor: AppColors.borderError,
  },
  input: {
    flex: 1,
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
    paddingVertical: AppSpacing.sm,
    textAlign: 'auto',
  },
  trailingAction: {
    marginStart: AppSpacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    ...AppTypography.bodySmall,
    marginTop: AppSpacing.xxs,
    textAlign: 'auto',
  },
  inverseErrorText: {
    color: AppColors.errorOnPrimary,
  },
  outlinedErrorText: {
    color: AppColors.error,
  },
});
