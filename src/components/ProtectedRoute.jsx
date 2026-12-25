import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  // Wait for the login check before deciding where to send the user
  if (loading) return null;

  if (!currentUser) {
    return <Navigate to="/operation/login" replace />;
  }

  return children;
}
