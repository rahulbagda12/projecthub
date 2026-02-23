import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../services/api';

const PrivateRoute = ({ children, adminOnly = false, studentOnly = false }) => {
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    if (!isAuthenticated || !user) {
        authService.logout();
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && user?.role !== 'admin') {
        return <Navigate to="/student/dashboard" replace />;
    }

    if (studentOnly && user?.role !== 'student') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return children;
};

export default PrivateRoute;
