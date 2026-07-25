import React from 'react';
import ErrorState from '../common/ErrorState';

export default function ProtectedRoute({ user, requiredRole, onNavigateLogin, children }) {
  if (!user) {
    if (onNavigateLogin) onNavigateLogin();
    return (
      <ErrorState
        title="Authentication Required"
        message="Please sign in to access the Lead Management Platform dashboard."
      />
    );
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <ErrorState
        title="403 Forbidden"
        message={`Access restricted. You require ${requiredRole === 'ROLE_ADMIN' ? 'Administrator' : 'specific'} permissions to view this page.`}
      />
    );
  }

  return children;
}
