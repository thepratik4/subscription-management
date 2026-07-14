import axiosInstance from './axios';

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_days: number;
  features: string[];
  is_active: boolean;
}

// Updated to match new API response
export interface Stats {
  users: number;
  subscriptions: number;
  plans: number;
  revenue?: number; // Optional if not in API
}

export interface PlanPayload {
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
}

export const adminApi = {
  getStats: () => 
    axiosInstance.get<Stats>('/admin/stats'),
  
  getPlans: () => 
    axiosInstance.get<Plan[]>('/admin/plans'),
  
  createPlan: (data: PlanPayload) => 
    axiosInstance.post<Plan>('/admin/plans', data),
  
  updatePlan: (id: string, data: PlanPayload) => 
    axiosInstance.put<Plan>(`/admin/plans/${id}`, data),
  
  deletePlan: (id: string) => 
    axiosInstance.delete(`/admin/plans/${id}`),
  
  togglePlanStatus: (id: string) => 
    axiosInstance.patch<Plan>(`/admin/plans/${id}/toggle`),
};