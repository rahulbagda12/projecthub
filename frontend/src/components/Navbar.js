import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { FiLogOut, FiUser, FiHome } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <span className="brand-icon">📚</span>
                    <span className="brand-text">Project</span>
                    <span className="brand-highlight">Hub</span>
                </Link>

                <div className="navbar-menu">
                    {isAuthenticated ? (
                        <>
                            <Link to={user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} className="nav-link">
                                <FiHome />
                                <span>Dashboard</span>
                            </Link>

                            <div className="user-info">
                                <FiUser />
                                <span>{user?.name}</span>
                                <span className="user-role">{user?.role}</span>
                            </div>

                            <button onClick={handleLogout} className="btn btn-logout">
                                <FiLogOut />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-secondary">Login</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
