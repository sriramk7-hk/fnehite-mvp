import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const safeParse = (value: string | null): any => {
  if (value === null) return null;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

// SecureStore keys must match ^[A-Za-z0-9._-]+$
const sanitizeSecureKey = (key: string): string =>
  key.replace(/[^A-Za-z0-9._-]/g, '_');


const getItem = async <T = any>(key: string): Promise<T | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return safeParse(value);
  } catch (error) {
    console.error(`AsyncStorage getItem error for key "${key}":`, error);
    return null;
  }
};


const setItem = async (key: string, value: any): Promise<void> => {
  try {
    const storedValue =
      typeof value === 'string' ? value : JSON.stringify(value);
    await AsyncStorage.setItem(key, storedValue);
  } catch (error) {
    console.error(`AsyncStorage setItem error for key "${key}":`, error);
    throw new Error('Failed to save data to storage.');
  }
};


const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`AsyncStorage removeItem error for key "${key}":`, error);
  }
};


const clearStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('AsyncStorage clear error:', error);
  }
};

const secureSetItem = async (key: string, value: any): Promise<void> => {
  try {
    const storedValue =
      typeof value === 'string' ? value : JSON.stringify(value);
    await SecureStore.setItemAsync(sanitizeSecureKey(key), storedValue);
  } catch (error) {
    console.error(`SecureStore setItem error for key "${key}":`, error);
    throw new Error('Failed to save data to secure storage.');
  }
};

const secureGetItem = async <T = any>(key: string): Promise<T | null> => {
  try {
    const value = await SecureStore.getItemAsync(sanitizeSecureKey(key));
    return safeParse(value);
  } catch (error) {
    console.error(`SecureStore getItem error for key "${key}":`, error);
    return null;
  }
};

const secureRemoveItem = async (key: string): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(sanitizeSecureKey(key));
  } catch (error) {
    console.error(`SecureStore removeItem error for key "${key}":`, error);
  }
};



export default { getItem, setItem, removeItem, clearStorage, safeParse, secureSetItem, secureGetItem, secureRemoveItem }
