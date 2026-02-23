import React, { useEffect, useMemo, useState } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import SubmitProject from './pages/SubmitProject';
import AdminDashboard from './pages/AdminDashboard';

import { authService } from './services/api';
import { LoadingProvider } from './context/LoadingContext';
import Preloader from './components/Preloader';

const AppLayout = () => {
    const [initialLoading, setInitialLoading] = useState(true);

    useEffect(() => {
        const onLoad = () => setInitialLoading(false);
        if (document.readyState === 'complete') {
            onLoad();
            return undefined;
        }

        window.addEventListener('load', onLoad);
        const timeout = setTimeout(onLoad, 1200);

        return () => {
            window.removeEventListener('load', onLoad);
            clearTimeout(timeout);
        };
    }, []);

    return (
        <div className="App">
            <Preloader initialLoading={initialLoading} />
            <Navbar />
            <Outlet />
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
};

const LoginRoute = () => {
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    if (isAuthenticated) {
        return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} />;
    }

    return <Login />;
};

const RegisterRoute = () => {
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    if (isAuthenticated) {
        return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} />;
    }

    return <Register />;
};

function App() {
    const routerFuture = useMemo(
        () => ({
            v7_startTransition: true,
            v7_relativeSplatPath: true
        }),
        []
    );

    const router = useMemo(
        () =>
            createBrowserRouter(
                [
                    {
                        path: '/',
                        element: <AppLayout />,
                        children: [
                            { index: true, element: <Home /> },
                            { path: 'login', element: <LoginRoute /> },
                            { path: 'register', element: <RegisterRoute /> },
                            {
                                path: 'student/dashboard',
                                element: (
                                    <PrivateRoute studentOnly>
                                        <StudentDashboard />
                                    </PrivateRoute>
                                )
                            },
                            {
                                path: 'student/submit',
                                element: (
                                    <PrivateRoute studentOnly>
                                        <SubmitProject />
                                    </PrivateRoute>
                                )
                            },
                            {
                                path: 'admin/dashboard',
                                element: (
                                    <PrivateRoute adminOnly>
                                        <AdminDashboard />
                                    </PrivateRoute>
                                )
                            },
                            { path: '*', element: <Navigate to="/" /> }
                        ]
                    }
                ],
                {
                    future: routerFuture
                }
            ),
        [routerFuture]
    );

    return (
        <LoadingProvider>
            <RouterProvider router={router} future={routerFuture} />
        </LoadingProvider>
    );
}

export default App;
