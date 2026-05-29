import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

/**
 * ProtectedRoute
 * Renders the given component if the current user's role is allowed; otherwise redirects.
 * Props:
 *   - component: Component to render when authorized
 *   - allowedRoles: array of role strings that may access this route (optional, default all)
 */
const ProtectedRoute = ({ component: Component, allowedRoles }) => {
  const { user } = useContext(AuthContext);
  const role = user?.role;

  // If no user (not logged in), redirect to home (or login page)
  if (!role) {
    return <Navigate to="/" replace />;
  }

  // If allowedRoles is defined, check membership
  if (Array.isArray(allowedRoles) && !allowedRoles.includes(role)) {
    // Not authorized – redirect to home or a "Not Authorized" page
    return <Navigate to="/" replace />;
  }

  // Authorized – render the component
  return <Component />;
};

export default ProtectedRoute;
