import axios from 'axios';
import { Book, BookCreate, User, Stats, AuthResponse } from '../types';

const API_URL = 'http://localhost:8055/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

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

export const authService = {
  async register(email: string, username: string, password: string): Promise<User> {
    const response = await api.post<User>('/auth/register', { email, username, password });
    return response.data;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    localStorage.setItem('token', response.data.access_token);
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },

  logout() {
    localStorage.removeItem('token');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
};

export const bookService = {
  async getBooks(status?: string): Promise<Book[]> {
    const params = status ? { status } : {};
    const response = await api.get<Book[]>('/books/', { params });
    return response.data;
  },

  async getBook(id: number): Promise<Book> {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  async createBook(book: BookCreate): Promise<Book> {
    const response = await api.post<Book>('/books/', book);
    return response.data;
  },

  async updateBook(id: number, book: Partial<BookCreate>): Promise<Book> {
    const response = await api.put<Book>(`/books/${id}`, book);
    return response.data;
  },

  async deleteBook(id: number): Promise<void> {
    await api.delete(`/books/${id}`);
  },

  async getStats(): Promise<Stats> {
    const response = await api.get<Stats>('/books/stats/summary');
    return response.data;
  }
};

export default api;
