import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const authApi = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post('/register', userData);
        return response.data;
    },
    getProfile: async (uid) => {
        const response = await api.get(`/profile/${uid}`);
        return response.data;
    }
};

export const casesApi = {
    getAll: async () => {
        const response = await api.get('/cases/');
        return response.data;
    },
    create: async (data) => {
        const response = await api.post('/cases/', data);
        return response.data;
    }
}

export const dashboardApi = {
    getMetrics: async () => {
        const response = await api.get('/dashboard/metrics');
        return response.data;
    }
}

export default api;
