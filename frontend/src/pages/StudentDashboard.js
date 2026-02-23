import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectService, authService } from '../services/api';
import { toast } from 'react-toastify';
import { FiPlus, FiFileText, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = authService.getCurrentUser();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await projectService.getMySubmissions();
            setProjects(response.data);
        } catch (error) {
            toast.error('Failed to fetch submissions');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved':
                return <FiCheckCircle className="status-icon approved" />;
            case 'Rejected':
                return <FiXCircle className="status-icon rejected" />;
            default:
                return <FiClock className="status-icon pending" />;
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <div className="dashboard-container">
                <div className="dashboard-header fade-in">
                    <div>
                        <h1>Welcome, {user?.name}! 👋</h1>
                        <p className="dashboard-subtitle">
                            {user?.program} - Division {user?.division}
                        </p>
                    </div>
                    <Link to="/student/submit" className="btn btn-primary">
                        <FiPlus /> Submit New Project
                    </Link>
                </div>

                <div className="stats-grid slide-in">
                    <div className="stat-card card">
                        <div className="stat-icon total">
                            <FiFileText />
                        </div>
                        <div className="stat-info">
                            <h3>{projects.length}</h3>
                            <p>Total Submissions</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon pending">
                            <FiClock />
                        </div>
                        <div className="stat-info">
                            <h3>{projects.filter(p => p.status === 'Pending').length}</h3>
                            <p>Pending Review</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon approved">
                            <FiCheckCircle />
                        </div>
                        <div className="stat-info">
                            <h3>{projects.filter(p => p.status === 'Approved').length}</h3>
                            <p>Approved</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon rejected">
                            <FiXCircle />
                        </div>
                        <div className="stat-info">
                            <h3>{projects.filter(p => p.status === 'Rejected').length}</h3>
                            <p>Rejected</p>
                        </div>
                    </div>
                </div>

                <div className="projects-section">
                    <h2 className="section-title">Your Submissions</h2>

                    {projects.length === 0 ? (
                        <div className="empty-state card">
                            <FiFileText size={64} />
                            <h3>No submissions yet</h3>
                            <p>Start by submitting your first project!</p>
                            <Link to="/student/submit" className="btn btn-primary">
                                <FiPlus /> Submit Project
                            </Link>
                        </div>
                    ) : (
                        <div className="projects-grid">
                            {projects.map((project, index) => (
                                <div key={project._id} className="project-card card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="project-header">
                                        <h3 className="project-title">{project.title}</h3>
                                        <span className={`badge badge-${project.status.toLowerCase()}`}>
                                            {project.status}
                                        </span>
                                    </div>

                                    <div className="project-meta">
                                        <p><strong>Program:</strong> {project.program}</p>
                                        <p><strong>Division:</strong> {project.division}</p>
                                        <p><strong>Submitted:</strong> {formatDate(project.createdAt)}</p>
                                    </div>

                                    <p className="project-description">{project.description.substring(0, 150)}...</p>

                                    {project.adminRemarks && (
                                        <div className="admin-remarks">
                                            <strong>Admin Remarks:</strong>
                                            <p>{project.adminRemarks}</p>
                                        </div>
                                    )}

                                    <div className="project-files">
                                        <div className="file-info">
                                            <FiFileText />
                                            <span>ZIP: {project.zipFile.filename}</span>
                                        </div>
                                        <div className="file-info">
                                            <FiFileText />
                                            <span>PDF: {project.pdfFile.filename}</span>
                                        </div>
                                    </div>

                                    <div className="project-status-indicator">
                                        {getStatusIcon(project.status)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
