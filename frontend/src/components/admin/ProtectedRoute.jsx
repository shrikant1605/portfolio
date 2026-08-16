import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../ui/LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="h-screen w-screen flex items-center justify-center bg-background"><LoadingSpinner /></div>;
  }

  if (!user) {
    return <Navigate to="/shrikantlogin" replace />;
  }

  return children;
};

export default ProtectedRoute;
