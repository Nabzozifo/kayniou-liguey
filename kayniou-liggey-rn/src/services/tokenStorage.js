import * as SecureStore from 'expo-secure-store';

// Stockage sécurisé des tokens (Keychain iOS / Keystore Android).
// Les tokens ne transitent jamais par AsyncStorage (non chiffré).

const TOKEN_KEY = 'auth_token';
const REFRESH_KEY = 'auth_refresh_token';

export const tokenStorage = {
  async getToken() {
    try { return await SecureStore.getItemAsync(TOKEN_KEY); }
    catch { return null; }
  },

  async setToken(token) {
    if (!token) return;
    try { await SecureStore.setItemAsync(TOKEN_KEY, token); } catch {}
  },

  async getRefreshToken() {
    try { return await SecureStore.getItemAsync(REFRESH_KEY); }
    catch { return null; }
  },

  async setRefreshToken(token) {
    if (!token) return;
    try { await SecureStore.setItemAsync(REFRESH_KEY, token); } catch {}
  },

  async clear() {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(REFRESH_KEY);
    } catch {}
  },
};

export default tokenStorage;
