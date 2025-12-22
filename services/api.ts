import axios from 'axios';
import { API_USERNAME, API_PASSWORD } from '@env';
import { useAuthStore } from '../store/authStore';
import { XMLParser } from 'fast-xml-parser';

// NOTE: Please create a .env file in the root of the project and add your API credentials.
// API_USERNAME="your_email@example.com"
// API_PASSWORD="your_password"

const API_BASE_URL = 'https://b2b.nap.si';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json, application/xml;q=0.9,*/*;q=0.8',
  },
});

const xmlParser = new XMLParser({ ignoreAttributes: false });

export const getAccessToken = async () => {
  try {
    if (!API_USERNAME || !API_PASSWORD) {
      throw new Error('Missing API_USERNAME or API_PASSWORD. Check your .env.');
    }

    const params = new URLSearchParams();
    params.append('grant_type', 'password');
    params.append('username', API_USERNAME);
    params.append('password', API_PASSWORD);

    const response = await axios.post(`${API_BASE_URL}/uc/user/token`, params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const { access_token, refresh_token, expires_in } = response.data;
    useAuthStore.getState().setTokens({
      accessToken: access_token,
      refreshToken: refresh_token,
      expiresIn: expires_in,
    });
    return access_token;
  } catch (error: any) {
    console.error('Error getting access token:', error?.response?.data || error?.message || error);
    useAuthStore.getState().clearTokens();
    throw error;
  }
};

export const refreshToken = async () => {
    const { refreshToken: currentRefreshToken } = useAuthStore.getState();
    if (!currentRefreshToken) {
        return getAccessToken();
    }

    try {
        const params = new URLSearchParams();
        params.append('grant_type', 'refresh_token');
        params.append('refresh_token', currentRefreshToken);

        const response = await axios.post(`${API_BASE_URL}/uc/user/token`, params, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const { access_token, refresh_token, expires_in } = response.data;
        useAuthStore.getState().setTokens({
            accessToken: access_token,
            refreshToken: refresh_token,
            expiresIn: expires_in,
        });
        return access_token;
    } catch (error: any) {
        console.error('Error refreshing token:', error?.response?.data || error?.message || error);
        useAuthStore.getState().clearTokens();
        // Fallback to getting a new access token
        return getAccessToken();
    }
};

api.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else if (API_USERNAME && API_PASSWORD) {
      // Fallback to HTTP Basic authentication
      config.auth = {
        username: API_USERNAME,
        password: API_PASSWORD,
      };
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newAccessToken = await refreshToken();
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export const fetchVehicleData = async (endpoint: string) => {
  try {
    const response = await api.get(`/data/${endpoint}`);
    return response.data;
  } catch (error: any) {
    console.error(`Error fetching vehicle data from ${endpoint}:`, error?.response?.data || error?.message || error);
    throw error;
  }
};

export const fetchSiriVehicleMonitoring = async () => {
  try {
    const body = `<?xml version="1.0" encoding="utf-8"?>\n<ServiceRequest xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns="http://www.siri.org.uk/siri">\n<RequestTimestamp>${new Date().toISOString()}</RequestTimestamp>\n<VehicleMonitoringRequest>\n<RequestTimestamp>${new Date().toISOString()}</RequestTimestamp>\n</VehicleMonitoringRequest>\n</ServiceRequest>`;

    const response = await api.post('/data/b2b.siri.api/ServiceRequest', body, {
      headers: {
        'Content-Type': 'application/xml',
        Accept: 'application/xml',
      },
    });

    const xml = response.data;
    const json = xmlParser.parse(xml);
    return json;
  } catch (error: any) {
    console.error('Error fetching SIRI VehicleMonitoring:', error?.response?.data || error?.message || error);
    throw error;
  }
};

export default api;
