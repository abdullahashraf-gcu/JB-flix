import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('authToken');
    if (token) {
      config.headers.auth = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/sign-up', userData),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, passwords) => api.patch(`/auth/reset-password/${token}`, passwords),
};

export const moviesAPI = {
  getAllMovies: (queryParams = '') => api.get(`/movie${queryParams}`),
  getMovie: (id) => api.get(`/movie/${id}`),
  createMovie: (movieData) => api.post('/movie', movieData),
  updateMovie: (id, movieData) => api.patch(`/movie/${id}`, movieData),
  deleteMovie: (id) => api.delete(`/movie/${id}`),
  getMovieStats: () => api.get('/movie/Stats'),
  getMoviesByGenre: (genre) => api.get(`/movie/Genre/${genre}`),
};

export const usersAPI = {
  getAllUsers: () => api.get('/users/getAllUsers'),
  updatePassword: (passwords) => api.patch('/users/update-password', passwords),
  updateProfile: (userData) => api.patch('/users/update-user', userData),
};

export default api;
