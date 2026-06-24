import axios from 'axios';
// import { useAuthModal } from './context/AuthModalContext'; // Import the context

const api = axios.create({
    baseURL: 'https://cpd-api.onrender.com/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach token to every request
api.interceptors.request.use(config => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 errors globally
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            const event = new CustomEvent('unauthorized'); // Trigger global unauthorized event
            window.dispatchEvent(event);
        }
        return Promise.reject(error);
    }
);

export default api;
