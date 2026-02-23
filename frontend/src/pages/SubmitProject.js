import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService, authService } from '../services/api';
import { toast } from 'react-toastify';
import { FiUpload, FiFileText, FiPackage } from 'react-icons/fi';
import './SubmitProject.css';

const SubmitProject = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const [formData, setFormData] = useState({
        title: '',
        program: user?.program || '',
        division: user?.division || '',
        description: ''
    });

    const [files, setFiles] = useState({
        zipFile: null,
        pdfFile: null
    });

    const [loading, setLoading] = useState(false);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [checkingSubmission, setCheckingSubmission] = useState(true);

    useEffect(() => {
        const checkSubmission = async () => {
            try {
                const response = await projectService.getMySubmissions();
                setHasSubmitted(Array.isArray(response.data) && response.data.length > 0);
            } catch (error) {
                setHasSubmitted(false);
            } finally {
                setCheckingSubmission(false);
            }
        };

        checkSubmission();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        const { name, files: fileList } = e.target;
        if (fileList && fileList[0]) {
            setFiles(prev => ({
                ...prev,
                [name]: fileList[0]
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!files.zipFile || !files.pdfFile) {
            toast.error('Please upload both ZIP and PDF files');
            return;
        }

        // Validate file types
        if (!files.zipFile.name.toLowerCase().endsWith('.zip')) {
            toast.error('Please upload a valid ZIP file for project code');
            return;
        }

        if (!files.pdfFile.name.toLowerCase().endsWith('.pdf')) {
            toast.error('Please upload a valid PDF file for project report');
            return;
        }

        setLoading(true);

        try {
            const submitData = new FormData();
            submitData.append('title', formData.title);
            submitData.append('program', formData.program);
            submitData.append('division', formData.division);
            submitData.append('description', formData.description);
            submitData.append('zipFile', files.zipFile);
            submitData.append('pdfFile', files.pdfFile);

            const response = await projectService.submitProject(submitData);

            if (response.success) {
                toast.success('Project submitted successfully! 🎉');
                navigate('/student/dashboard');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit project. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (checkingSubmission) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (hasSubmitted) {
        return (
            <div className="submit-page">
                <div className="submit-container">
                    <div className="submit-header fade-in">
                        <h1>Submission Locked</h1>
                        <p>You have already submitted a project. Only one submission is allowed.</p>
                    </div>
                    <div className="card text-center">
                        <p className="text-muted">If you need changes, please contact the admin.</p>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => navigate('/student/dashboard')}
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="submit-page">
            <div className="submit-container">
                <div className="submit-header fade-in">
                    <h1>Submit New Project</h1>
                    <p>Fill in the details below to submit your project for review</p>
                </div>

                <form onSubmit={handleSubmit} className="submit-form card slide-in">
                    <div className="form-group">
                        <label className="form-label">Project Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-control"
                            placeholder="Enter your project title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Program</label>
                            <input
                                type="text"
                                className="form-control"
                                value={formData.program}
                                disabled
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Division</label>
                            <input
                                type="text"
                                className="form-control"
                                value={formData.division}
                                disabled
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Project Description</label>
                        <textarea
                            name="description"
                            className="form-control"
                            placeholder="Describe your project in detail (minimum 50 characters)"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            minLength={50}
                            maxLength={2000}
                            rows={6}
                        />
                        <small className="text-muted">
                            {formData.description.length}/2000 characters
                        </small>
                    </div>

                    <div className="upload-section">
                        <h3>Upload Files</h3>

                        <div className="form-group">
                            <label className="form-label">
                                <FiPackage /> Project Code (ZIP)
                            </label>
                            <div className="file-upload">
                                <input
                                    type="file"
                                    name="zipFile"
                                    accept=".zip"
                                    onChange={handleFileChange}
                                    required
                                />
                                <div className="file-upload-label">
                                    <FiUpload size={24} />
                                    <div>
                                        {files.zipFile ? (
                                            <>
                                                <strong>{files.zipFile.name}</strong>
                                                <p>({(files.zipFile.size / 1024 / 1024).toFixed(2)} MB)</p>
                                            </>
                                        ) : (
                                            <>
                                                <strong>Click to upload ZIP file</strong>
                                                <p>Maximum size: 50MB</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <FiFileText /> Project Report (PDF)
                            </label>
                            <div className="file-upload">
                                <input
                                    type="file"
                                    name="pdfFile"
                                    accept=".pdf"
                                    onChange={handleFileChange}
                                    required
                                />
                                <div className="file-upload-label">
                                    <FiUpload size={24} />
                                    <div>
                                        {files.pdfFile ? (
                                            <>
                                                <strong>{files.pdfFile.name}</strong>
                                                <p>({(files.pdfFile.size / 1024 / 1024).toFixed(2)} MB)</p>
                                            </>
                                        ) : (
                                            <>
                                                <strong>Click to upload PDF file</strong>
                                                <p>Maximum size: 50MB</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate('/student/dashboard')}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : 'Submit Project'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SubmitProject;
