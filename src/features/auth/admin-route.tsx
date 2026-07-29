import { Navigate } from 'react-router-dom';
import { useAuth } from './auth-context';
import { canManageUsers } from './permissions';

interface AdminRouteProps {
  children: React.ReactNode;
}

export function AdminRoute({
  children,
}: AdminRouteProps) {
  const { loading, profile } = useAuth();

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Cargando...</p>
      </main>
    );
  }

  if (!canManageUsers(profile)) {
    return <Navigate to="/app" replace />;
  }

  return <>{children}</>;
}