import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Loader from './Loader';

export default function ProtectedRoute({ children, requiredRole = null }) {
  const { token, user, loading } = useContext(AuthContext);

  // While AuthProvider is initializing (reading localStorage), show loader
  if (loading) {
    return <Loader fullScreen message="Initializing..." />;
  }

  // Not authenticated → redirect to role selection
  if (!token) {
    return <Navigate to="/role-selection" replace />;
  }

  // Role-based protection
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
