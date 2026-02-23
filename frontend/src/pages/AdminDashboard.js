import React, { useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/api';
import { toast } from 'react-toastify';
import { FiFilter, FiDownload, FiEdit2, FiTrash2, FiCheckCircle, FiXCircle, FiEye } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        program: '',
        division: '',
        status: ''
    });
    const [selectedProject, setSelectedProject] = useState(null);
    const [reviewModal, setReviewModal] = useState(false);
    const [reviewData, setReviewData] = useState({
        status: '',
        adminRemarks: ''
    });

    const fetchProjects = useCallback(async () => {
        try {
            const response = await adminService.getAllProjects(filters);
            setProjects(response.data);
        } catch (error) {
            toast.error('Failed to fetch projects');
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const clearFilters = () => {
        setFilters({
            program: '',
            division: '',
            status: ''
        });
    };

    const openReviewModal = (project) => {
        setSelectedProject(project);
        setReviewData({
            status: project.status,
            adminRemarks: project.adminRemarks || ''
        });
        setReviewModal(true);
    };

    const closeReviewModal = () => {
        setReviewModal(false);
        setSelectedProject(null);
        setReviewData({ status: '', adminRemarks: '' });
    };

    const handleReviewSubmit = async () => {
        try {
            await adminService.updateProjectStatus(selectedProject._id, reviewData);
            toast.success('Project status updated successfully! ✅');
            closeReviewModal();
            fetchProjects();
        } catch (error) {
            toast.error('Failed to update project status');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await adminService.deleteProject(id);
                toast.success('Project deleted successfully');
                fetchProjects();
            } catch (error) {
                toast.error('Failed to delete project');
            }
        }
    };

    const handleDownload = async (id, type) => {
        try {
            const blob = await adminService.downloadFile(id, type);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `project-${type}.${type}`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast.success(`${type.toUpperCase()} file downloaded!`);
        } catch (error) {
            toast.error('Failed to download file');
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const stats = {
        total: projects.length,
        pending: projects.filter(p => p.status === 'Pending').length,
        approved: projects.filter(p => p.status === 'Approved').length,
        rejected: projects.filter(p => p.status === 'Rejected').length
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <div className="admin-container">
                <div className="admin-header fade-in">
                    <h1>Admin Dashboard 🛡️</h1>
                    <p>Manage and review all project submissions</p>
                </div>

                <div className="stats-grid slide-in">
                    <div className="stat-card card">
                        <div className="stat-icon total"><FiEye /></div>
                        <div className="stat-info">
                            <h3>{stats.total}</h3>
                            <p>Total Projects</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon pending"><FiFilter /></div>
                        <div className="stat-info">
                            <h3>{stats.pending}</h3>
                            <p>Pending Review</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon approved"><FiCheckCircle /></div>
                        <div className="stat-info">
                            <h3>{stats.approved}</h3>
                            <p>Approved</p>
                        </div>
                    </div>

                    <div className="stat-card card">
                        <div className="stat-icon rejected"><FiXCircle /></div>
                        <div className="stat-info">
                            <h3>{stats.rejected}</h3>
                            <p>Rejected</p>
                        </div>
                    </div>
                </div>

                <div className="filters-section card">
                    <h3><FiFilter /> Filter Projects</h3>
                    <div className="filters-grid">
                        <div className="form-group">
                            <label className="form-label">Program</label>
                            <select name="program" className="form-control" value={filters.program} onChange={handleFilterChange}>
                                <option value="">All Programs</option>
                                <option value="BCA">BCA</option>
                                <option value="BSc IT">BSc IT</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Division</label>
                            <select name="division" className="form-control" value={filters.division} onChange={handleFilterChange}>
                                <option value="">All Divisions</option>
                                {['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'F1', 'F2'].map(div => (
                                    <option key={div} value={div}>{div}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select name="status" className="form-control" value={filters.status} onChange={handleFilterChange}>
                                <option value="">All Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Approved">Approved</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">&nbsp;</label>
                            <button onClick={clearFilters} className="btn btn-secondary w-100">Clear Filters</button>
                        </div>
                    </div>
                </div>

                <div className="projects-table-section">
                    <h2>All Submissions ({projects.length})</h2>

                    {projects.length === 0 ? (
                        <div className="empty-state card">
                            <FiEye size={64} />
                            <h3>No projects found</h3>
                            <p>Try adjusting your filters</p>
                        </div>
                    ) : (
                        <div className="table-wrapper card">
                            <table className="projects-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Student</th>
                                        <th>Program/Div</th>
                                        <th>Submitted</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {projects.map(project => (
                                        <tr key={project._id} className="fade-in">
                                            <td data-label="Title">
                                                <strong>{project.title}</strong>
                                                <p className="text-muted">{project.description.substring(0, 50)}...</p>
                                            </td>
                                            <td data-label="Student">
                                                <div>{project.studentName}</div>
                                                <div className="text-muted">{project.studentEmail}</div>
                                            </td>
                                            <td data-label="Program / Division">
                                                <span className="badge-program">{project.program}</span>
                                                <br />
                                                <span className="badge-division">{project.division}</span>
                                            </td>
                                            <td data-label="Submitted" className="text-muted">{formatDate(project.createdAt)}</td>
                                            <td data-label="Status">
                                                <span className={`badge badge-${project.status.toLowerCase()}`}>
                                                    {project.status}
                                                </span>
                                            </td>
                                            <td data-label="Actions">
                                                <div className="action-buttons">
                                                    <button
                                                        onClick={() => openReviewModal(project)}
                                                        className="btn-icon btn-primary"
                                                        title="Review"
                                                    >
                                                        <FiEdit2 />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDownload(project._id, 'zip')}
                                                        className="btn-icon btn-secondary"
                                                        title="Download ZIP"
                                                    >
                                                        <FiDownload />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDownload(project._id, 'pdf')}
                                                        className="btn-icon btn-secondary"
                                                        title="Download PDF"
                                                    >
                                                        <FiDownload />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(project._id)}
                                                        className="btn-icon btn-danger"
                                                        title="Delete"
                                                    >
                                                        <FiTrash2 />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {reviewModal && (
                    <div className="modal-overlay" onClick={closeReviewModal}>
                        <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Review Project</h2>
                                <button onClick={closeReviewModal} className="modal-close">&times;</button>
                            </div>

                            <div className="modal-body">
                                <h3>{selectedProject.title}</h3>
                                <p><strong>Student:</strong> {selectedProject.studentName}</p>
                                <p><strong>Program:</strong> {selectedProject.program} - {selectedProject.division}</p>
                                <p><strong>Description:</strong> {selectedProject.description}</p>

                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <select
                                        className="form-control"
                                        value={reviewData.status}
                                        onChange={(e) => setReviewData({ ...reviewData, status: e.target.value })}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Approved">Approved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Admin Remarks</label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="Add your remarks here..."
                                        value={reviewData.adminRemarks}
                                        onChange={(e) => setReviewData({ ...reviewData, adminRemarks: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button onClick={closeReviewModal} className="btn btn-secondary">Cancel</button>
                                <button onClick={handleReviewSubmit} className="btn btn-primary">Update Status</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
