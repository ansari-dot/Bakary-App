import axios from 'axios';
import { useAppStore } from '../store/useAppStore';

// Base configuration with a mock API for demonstration (JSONPlaceholder)
export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Inject Auth Token from Zustand Store
apiClient.interceptors.request.use(
  async (config) => {
    // In a real application, you might pull a token from a storage mechanism or the state store:
    // const token = useAppStore.getState().user?.token;
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global Error Handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response ? error.response.status : null;

    if (status === 401) {
      console.warn('Unauthorized! Logging out user.');
      useAppStore.getState().logout();
    } else if (status === 500) {
      console.error('Internal Server Error. Please try again later.');
    }

    return Promise.reject(error);
  }
);
