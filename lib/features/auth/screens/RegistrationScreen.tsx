import React, { type ComponentRef, useRef } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  type TextInput,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../../core/components/AppButton';
import { AppTextField } from '../../../core/components/AppTextField';
import { AppAssets } from '../../../core/constants/AppAssets';
import { t } from '../../../core/l10n/i18n';
import type { RootStackParamList } from '../../../core/navigation/NavigationTypes';
import {
  AppColors,
  AppSpacing,
  AppTouchTargets,
  AppTypography,
} from '../../../core/theme/AppTheme';
import { useRegister } from '../hooks/useRegister';

type RegistrationScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'RegistrationScreen'
>;

export function RegistrationScreen({ navigation }: RegistrationScreenProps) {
  const phoneRef = useRef<ComponentRef<typeof TextInput> | null>(null);
  const emailRef = useRef<ComponentRef<typeof TextInput> | null>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput> | null>(null);
  const {
    fullName,
    phone,
    email,
    password,
    isPasswordVisible,
    errors,
    isSubmitting,
    setFullName,
    setPhone,
    setEmail,
    setPassword,
    togglePasswordVisibility,
    submit,
  } = useRegister();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={AppAssets.routeLogoWhite}
            resizeMode="contain"
            accessibilityLabel={t('common.brandName')}
            style={styles.logo}
          />
          <View style={styles.form}>
            <AppTextField
              label={t('auth.fullNameLabel')}
              value={fullName}
              onChangeText={setFullName}
              placeholder={t('auth.fullNamePlaceholder')}
              error={errors.fullName}
              autoCapitalize="words"
              returnKeyType="next"
              onSubmitEditing={() => phoneRef.current?.focus()}
              testID="register.input.fullName"
            />
            <AppTextField
              label={t('auth.phoneLabel')}
              value={phone}
              onChangeText={setPhone}
              placeholder={t('auth.phonePlaceholder')}
              error={errors.phone}
              inputRef={phoneRef}
              keyboardType="phone-pad"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              testID="register.input.phone"
            />
            <AppTextField
              label={t('auth.emailLabel')}
              value={email}
              onChangeText={setEmail}
              placeholder={t('auth.emailPlaceholder')}
              error={errors.email}
              inputRef={emailRef}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              testID="register.input.email"
            />
            <AppTextField
              label={t('auth.passwordLabel')}
              value={password}
              onChangeText={setPassword}
              placeholder={t('auth.passwordPlaceholder')}
              error={errors.password}
              inputRef={passwordRef}
              isPassword
              isPasswordVisible={isPasswordVisible}
              onTogglePasswordVisibility={togglePasswordVisibility}
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={submit}
              testID="register.input.password"
              trailingActionTestID="register.button.togglePassword"
            />
            <AppButton
              title={t('auth.signUpButton')}
              onPress={submit}
              variant="inverse"
              isLoading={isSubmitting}
              testID="register.button.submit"
              style={styles.submitButton}
            />
          </View>
          <Pressable
            testID="register.link.signIn"
            accessibilityRole="link"
            onPress={() => navigation.goBack()}
            style={styles.footerLink}
          >
            <Text style={styles.footerLinkText}>
              {t('auth.alreadyHaveAccount')}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: AppSpacing.screenGutter,
    paddingTop: AppSpacing.xl,
    paddingBottom: AppSpacing.xxxl,
  },
  logo: {
    width: 160,
    height: 52,
    alignSelf: 'center',
    marginBottom: AppSpacing.xl,
  },
  form: {
    marginBottom: AppSpacing.md,
  },
  submitButton: {
    marginTop: AppSpacing.sm,
  },
  footerLink: {
    minHeight: AppTouchTargets.minSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLinkText: {
    ...AppTypography.bodyLarge,
    color: AppColors.textInverse,
    textAlign: 'center',
  },
});
