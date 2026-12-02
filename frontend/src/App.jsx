import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthProvider';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import SelectPlatformPage from './pages/SelectPlatformPage';
import ConnectionPage from './pages/ConnectionPage';
import SuccessPage from './pages/SuccessPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import { AUTHORIZED_ADMIN_EMAIL } from './services/supabase';

function AdminRoute() {
  const { session, loading, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const authorized =
    session?.user?.email?.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

  useEffect(() => {
    if (!loading && session && !authorized) {
      signOut()
        .catch((error) => {
          console.error('Unable to end an unauthorized admin session:', error);
        })
        .finally(() => {
          navigate('/admin/login', {
            replace: true,
            state: { unauthorized: true },
          });
        });
    }
  }, [authorized, loading, navigate, session, signOut]);

  if (loading || (session && !authorized)) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-zinc-400">
        Verifying admin access...
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <AdminDashboardPage />;
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/select-platform" element={<SelectPlatformPage />} />
        <Route path="/connect/:platform" element={<ConnectionPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
