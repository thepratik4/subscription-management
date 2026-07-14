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

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'expired' | 'cancelled';
  start_date: string;
  end_date: string;
  plan?: Plan;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}

export const userApi = {
  // Changed from /api/user/plans to just /api/plans
  getPlans: () => 
    axiosInstance.get<Plan[]>('/plans'),
  
  getMySubscriptions: () => 
    axiosInstance.get<Subscription[]>('/subscriptions/my'),
  
  subscribeToPlan: (planId: string) => 
    axiosInstance.post<Subscription>('/subscriptions/subscribe', { planId }),
  
  getNotifications: () => 
    axiosInstance.get<Notification[]>('/notifications/my'),
  
  markNotificationAsRead: (id: string) => 
    axiosInstance.put(`/notifications/${id}/read`),
};