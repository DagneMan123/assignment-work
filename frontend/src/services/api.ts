import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. Request interceptor - ቶከን ለመጨመር
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response interceptor - ስህተቶችን ለመያዝ
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (userData: any) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
  updateProfile: (userData: any) => api.put('/auth/profile', userData),
  
  setAuthToken: (token: string) => {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },
  removeAuthToken: () => {
    delete api.defaults.headers.common['Authorization'];
  },
};

export const postsApi = {
  getAll: (params?: any) => api.get('/posts', { params }),
  getBySlug: (slug: string) => api.get(`/posts/${slug}`),
  getByCategory: (categorySlug: string, params?: any) =>
    api.get(`/posts/category/${categorySlug}`, { params }),
  getByTag: (tagSlug: string, params?: any) =>
    api.get(`/posts/tag/${tagSlug}`, { params }),
  
  // ✅ ማስተካከያ፡ ምስል ያለበት ዳታ (FormData) ሲላክ Header መጨመር አለበት
  create: (formData: FormData) => 
    api.post('/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  
  // ✅ ማስተካከያ፡ Update ሲደረግም ምስል ሊኖር ስለሚችል FormData ይቀበላል
  update: (id: number, formData: FormData) => 
    api.put(`/posts/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
    
  delete: (id: number) => api.delete(`/posts/${id}`),
  incrementViews: (slug: string) => api.post(`/posts/${slug}/view`),
  likePost: (slug: string) => api.post(`/posts/${slug}/like`),
};

export const categoriesApi = {
  getAll: (params?: any) => api.get('/categories', { params }),
  getBySlug: (slug: string) => api.get(`/categories/${slug}`),
};

export const tagsApi = {
  getAll: (params?: any) => api.get('/tags', { params }),
  getBySlug: (slug: string) => api.get(`/tags/${slug}`),
};

// ዳሽቦርድ ላይ ዳታው እንዲመጣልህ ይህ ያስፈልጋል
export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
};

// ምስል ብቻ ለብቻው ለመጫን ካስፈለገ
export const uploadImage = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append('featuredImage', file); // ባክኤንድ ላይ upload.single('featuredImage') ስላልክ ይሄን ስም ተጠቀም
  
  const response = await api.post('/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default api;