import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute
 * Renders the given component if a role is present; otherwise redirects to home.
 * In a real app this would check permissions against allowed roles.
 */
const ProtectedRoute = ({ role, component: Component }) => {
  if (!role) {
    // No user role – redirect to home (or login page)
    return <Navigate to="/" replace />;
  }
  // For demo purposes we allow all roles to access all components.
  // Extend this logic to restrict based on `role` and route metadata.
  return <Component />;
};

export default ProtectedRoute;
