import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKeys } from '../constants/StorageKeys';
import { AppLogger } from '../logger/AppLogger';

export const LocalStorage = {
  async getToken(): Promise<string | null> {
    try {
      const value = await AsyncStorage.getItem(StorageKeys.authToken);
      return value && value.trim().length > 0 ? value : null;
    } catch (error) {
      AppLogger.e('LocalStorage', 'getToken failed', error);
      return null;
    }
  },

  async setToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem(StorageKeys.authToken, token);
    } catch (error) {
      AppLogger.e('LocalStorage', 'setToken failed', error);
    }
  },

  async clearToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem(StorageKeys.authToken);
    } catch (error) {
      AppLogger.e('LocalStorage', 'clearToken failed', error);
    }
  },
};
