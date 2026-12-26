import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKeys } from '../../../lib/core/constants/StorageKeys';
import { LocalStorage } from '../../../lib/core/local/LocalStorage';

describe('LocalStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('stores, reads, and clears token', async () => {
    await LocalStorage.setToken('jwt-123');
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      StorageKeys.authToken,
      'jwt-123',
    );

    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce('jwt-123');
    await expect(LocalStorage.getToken()).resolves.toBe('jwt-123');

    await LocalStorage.clearToken();
    expect(AsyncStorage.removeItem).toHaveBeenCalledWith(StorageKeys.authToken);
  });

  it('returns null when token is empty or getItem throws', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce('   ');
    await expect(LocalStorage.getToken()).resolves.toBeNull();

    (AsyncStorage.getItem as jest.Mock).mockRejectedValueOnce(new Error('fs'));
    await expect(LocalStorage.getToken()).resolves.toBeNull();
  });
});
