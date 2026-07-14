import { useEffect, useState } from 'react';
import {
  Bell,
  Calendar,
  CreditCard,
  LogOut,
  Zap,
  Package,
  BellDot,
  X,
  Check
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axiosInstance from '../api/axios';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_days: number;
  features: string[];
  is_active: boolean;
}

interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'expired' | 'cancelled';
  start_date: string;
  end_date: string;
  plan?: Plan;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}

export default function UserDashboard() {
  const { profile, signOut } = useAuth();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.id) {
      loadData();
    }
  }, [profile]);

  const loadData = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);
      const userId = profile.id;

      const [plansRes, subsRes, notifRes] = await Promise.all([
        axiosInstance.get('/plans'),
        axiosInstance.get('/subscriptions/my', { params: { userId } }),
        axiosInstance.get('/notifications/my', { params: { userId } })
      ]);

      const fetchedPlans: Plan[] = Array.isArray(plansRes.data) ? plansRes.data : [];
      const fetchedSubs: Subscription[] = Array.isArray(subsRes.data) ? subsRes.data : [];

      // ✅ FIX: remove subscribed plans from available plans
      // ✅ Collect subscribed plan IDs safely
const subscribedPlanIds = new Set<string>();

fetchedSubs.forEach(sub => {
  if (sub.plan_id) subscribedPlanIds.add(sub.plan_id);
  if (sub.plan?.id) subscribedPlanIds.add(sub.plan.id);
});

// ✅ Remove subscribed plans
const filteredPlans = fetchedPlans.filter(
  plan => !subscribedPlanIds.has(plan.id)
);

// ✅ Extra safety: remove duplicate plans by ID
const uniquePlans = Array.from(
  new Map(filteredPlans.map(p => [p.id, p])).values()
);

setSubscriptions(fetchedSubs);
setPlans(uniquePlans);

      setSubscriptions(fetchedSubs);
      setPlans(uniquePlans);
      setNotifications(Array.isArray(notifRes.data) ? notifRes.data : []);
    } catch (err: any) {
      console.error('Dashboard load failed:', err);
      if (err.response?.status === 401) {
        alert('Session expired. Please login again.');
        signOut();
      } else {
        alert('Failed to load dashboard data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await axiosInstance.put(`/notifications/${id}/read`);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error('Mark read failed:', err);
    }
  };

  const subscribeToPlan = async (planId: string) => {
    if (!profile?.id) return;

    const plan = plans.find(p => p.id === planId);
    if (!plan) return alert('Plan not found');

    if (!confirm(`Subscribe to "${plan.name}" plan for $${plan.price}?`)) return;

    try {
      await axiosInstance.post('/subscriptions/subscribe', {
        userId: profile.id,
        planId
      });

      // ✅ FIX: reload everything from DB
      await loadData();

      alert('Subscribed successfully!');
    } catch (err: any) {
      console.error('Subscribe error:', err);
      alert(err.response?.data?.message || 'Failed to subscribe');
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 border-green-500/50 text-green-300';
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300';
      case 'error':
        return 'bg-red-500/20 border-red-500/50 text-red-300';
      default:
        return 'bg-blue-500/20 border-blue-500/50 text-blue-300';
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900">
      {/* NAVBAR */}
      <nav className="bg-slate-800/50 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold text-white">SubsFlow</h1>
              <p className="text-xs text-gray-400">User Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
            >
              {unreadCount > 0 ? (
                <BellDot className="w-6 h-6 text-blue-400" />
              ) : (
                <Bell className="w-6 h-6 text-gray-400" />
              )}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {profile?.full_name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-white font-medium">{profile?.full_name}</span>
            </div>

            <button
              onClick={signOut}
              className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-all group"
            >
              <LogOut className="w-6 h-6 text-red-400 group-hover:text-red-300" />
            </button>
          </div>
        </div>
      </nav>

      {/* NOTIFICATIONS */}
      {showNotifications && (
        <div className="fixed top-20 right-6 w-96 max-h-[600px] bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl z-50 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-white font-semibold">Notifications</h3>
            <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <div className="overflow-y-auto max-h-[500px]">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400">No notifications yet</div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${!notif.is_read ? 'bg-blue-500/5' : ''}`}
                  onClick={() => !notif.is_read && markAsRead(notif.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getNotificationColor(notif.type)}`}>
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-1">{notif.title}</h4>
                      <p className="text-gray-400 text-sm">{notif.message}</p>
                      <p className="text-gray-500 text-xs mt-2">{new Date(notif.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SUBSCRIPTIONS */}
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {profile?.full_name}!</h2>
          <p className="text-gray-400">Manage your subscriptions and explore all available plans</p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-blue-400" />
            Your Subscriptions
          </h3>
          {subscriptions.length === 0 ? (
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-white/10 p-12 text-center">
              <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">You don't have any subscriptions yet</p>
              <p className="text-gray-500 text-sm mt-2">Explore plans below to get started</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subscriptions.map((sub) => (
                <div key={sub.id} className="group bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-blue-400/50 transition-all duration-300 hover:scale-105">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-xl font-bold text-white">{sub.plan?.name || 'Unknown Plan'}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${sub.status === 'active' ? 'bg-green-500/20 text-green-400' : sub.status === 'expired' ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'}`}>
                      {sub.status || 'unknown'}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4">{sub.plan?.description || 'No description available'}</p>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>Ends: {sub.end_date ? new Date(sub.end_date).toLocaleDateString() : 'N/A'}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-2xl font-bold text-white">${sub.plan?.price || '0.00'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PLANS */}
        <div>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-6">
            <Package className="w-6 h-6 text-cyan-400" />
            All Available Plans
          </h3>

          {plans.length === 0 ? (
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-white/10 p-12 text-center">
              <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No plans available at the moment</p>
              <button onClick={loadData} className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300">
                Refresh Plans
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div key={plan.id} className="group backdrop-blur-xl rounded-2xl border p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-slate-800/50 border-white/10 hover:border-cyan-400/50 hover:shadow-cyan-500/20">
                  <div className="mb-6">
                    <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                    <p className="text-gray-400">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">${plan.price}</span>
                      <span className="text-gray-400">/ {plan.duration_days} days</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features && plan.features.length > 0 ? (
                      plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No features listed</p>
                    )}
                  </div>

                  <button onClick={() => subscribeToPlan(plan.id)} className="w-full py-3 font-semibold rounded-xl transition-all duration-300 shadow-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600">
                    Subscribe Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
