import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

type Page = 'landing' | 'auth' | 'dashboard';

function App() {
  const { user, profile, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  useEffect(() => {
    if (loading) return;

    if (user && profile) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('landing');
    }
  }, [user, profile, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!user || !profile) {
    return currentPage === 'auth'
      ? <Auth onSuccess={() => setCurrentPage('dashboard')} />
      : <Landing onGetStarted={() => setCurrentPage('auth')} />;
  }

  return profile.role === 'admin'
    ? <AdminDashboard />
    : <UserDashboard />;
}


export default App;
