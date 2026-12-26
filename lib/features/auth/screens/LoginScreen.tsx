import React, { type ComponentRef, useRef } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  type TextInput,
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
import { useLogin } from '../hooks/useLogin';

type LoginScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'LoginScreen'
>;

export function LoginScreen({ navigation }: LoginScreenProps) {
  const passwordRef = useRef<ComponentRef<typeof TextInput> | null>(null);
  const {
    email,
    password,
    isPasswordVisible,
    emailError,
    passwordError,
    isSubmitting,
    handleEmailChange,
    handlePasswordChange,
    togglePasswordVisibility,
    submit,
  } = useLogin();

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
          <Text style={styles.title}>{t('auth.welcomeBack')}</Text>
          <Text style={styles.subtitle}>{t('auth.signInSubtitle')}</Text>

          <View style={styles.form}>
            <AppTextField
              label={t('auth.emailLabel')}
              value={email}
              onChangeText={handleEmailChange}
              placeholder={t('auth.emailPlaceholder')}
              error={emailError}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              testID="login.input.email"
            />
            <AppTextField
              label={t('auth.passwordLabel')}
              value={password}
              onChangeText={handlePasswordChange}
              placeholder={t('auth.passwordPlaceholder')}
              error={passwordError}
              isPassword
              isPasswordVisible={isPasswordVisible}
              onTogglePasswordVisibility={togglePasswordVisibility}
              inputRef={passwordRef}
              textContentType="password"
              autoComplete="password"
              returnKeyType="done"
              onSubmitEditing={submit}
              testID="login.input.password"
              trailingActionTestID="login.button.togglePassword"
            />
            <AppButton
              title={t('auth.loginButton')}
              onPress={submit}
              variant="inverse"
              isLoading={isSubmitting}
              testID="login.button.submit"
              style={styles.submitButton}
            />
          </View>

          <Pressable
            testID="login.link.createAccount"
            accessibilityRole="link"
            onPress={() => navigation.navigate('RegistrationScreen')}
            style={styles.footerLink}
          >
            <Text style={styles.footerLinkText}>{t('auth.createAccount')}</Text>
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
    paddingTop: AppSpacing.xxl,
    paddingBottom: AppSpacing.xxxl,
  },
  logo: {
    width: 180,
    height: 60,
    alignSelf: 'center',
    marginBottom: AppSpacing.xxl,
  },
  title: {
    ...AppTypography.titleLarge,
    color: AppColors.textInverse,
    textAlign: 'auto',
    marginBottom: AppSpacing.xxs,
  },
  subtitle: {
    ...AppTypography.bodyLarge,
    color: AppColors.textInverseMuted,
    textAlign: 'auto',
    marginBottom: AppSpacing.xl,
  },
  form: {
    marginBottom: AppSpacing.lg,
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
