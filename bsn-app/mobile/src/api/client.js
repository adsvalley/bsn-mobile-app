import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️  Change this to your VPS/server IP when deploying
export const MIDDLEWARE_URL = 'https://api.body-shop.tn';

const api = axios.create({ baseURL: MIDDLEWARE_URL });

// Attach JWT token to every request automatically
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('bsn_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
