import axios from 'axios';
import { loadingStore } from '../context/LoadingContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        loadingStore.increment();
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        loadingStore.decrement();
        return Promise.reject(error);
    }
);

// Handle responses
api.interceptors.response.use(
    (response) => {
        loadingStore.decrement();
        return response;
    },
    (error) => {
        loadingStore.decrement();
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth Services
export const authService = {
    register: async (payload) => {
        const response = await api.post('/auth/register', payload);
        if (response.data.success) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data));
        }
        return response.data;
    },

    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.success) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data));
        }
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    isAuthenticated: () => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        return !!token && !!user;
    }
};

// Project Services
export const projectService = {
    submitProject: async (formData) => {
        const response = await api.post('/projects/submit', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    getMySubmissions: async () => {
        const response = await api.get('/projects/my-submissions');
        return response.data;
    },

    getProject: async (id) => {
        const response = await api.get(`/projects/${id}`);
        return response.data;
    }
};

// Admin Services
export const adminService = {
    getAllProjects: async (filters = {}) => {
        const params = new URLSearchParams();
        if (filters.program) params.append('program', filters.program);
        if (filters.division) params.append('division', filters.division);
        if (filters.status) params.append('status', filters.status);

        const response = await api.get(`/admin/projects?${params.toString()}`);
        return response.data;
    },

    updateProjectStatus: async (id, statusData) => {
        const response = await api.put(`/admin/projects/${id}/status`, statusData);
        return response.data;
    },

    editProject: async (id, projectData) => {
        const response = await api.put(`/admin/projects/${id}`, projectData);
        return response.data;
    },

    deleteProject: async (id) => {
        const response = await api.delete(`/admin/projects/${id}`);
        return response.data;
    },

    downloadFile: async (id, type) => {
        const response = await api.get(`/admin/download/${id}/${type}`, {
            responseType: 'blob'
        });
        return response.data;
    }
};

export default api;
