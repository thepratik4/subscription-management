import axiosInstance from './axios';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'USER' | 'ADMIN';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

export const authApi = {
  register: (data: RegisterData) => 
    axiosInstance.post<AuthResponse>('/auth/register', data),
  
  login: (data: LoginData) => 
    axiosInstance.post<AuthResponse>('/auth/login', data),
};