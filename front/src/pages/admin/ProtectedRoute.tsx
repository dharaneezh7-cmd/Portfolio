import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { admin, loading } = useAuth();
  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center text-slate-400">Checking authentication...</div>;
  }
  if (!admin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}
