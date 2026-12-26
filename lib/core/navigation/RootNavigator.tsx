import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { RegistrationScreen } from '../../features/auth/screens/RegistrationScreen';
import { HomeScreen } from '../../features/commerce/screens/HomeScreen';
import { useAuth } from '../context/AuthContext';
import { AppColors } from '../theme/AppTheme';
import type { RootStackParamList } from './NavigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isHydrating, isAuthenticated } = useAuth();

  if (isHydrating) {
    return <View style={styles.bootView} testID="app.bootView" />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
      ) : (
        <>
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen
            name="RegistrationScreen"
            component={RegistrationScreen}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  bootView: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },
});
