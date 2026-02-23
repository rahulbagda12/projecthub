import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { toast } from 'react-toastify';
import { FiAtSign, FiBookOpen, FiLock, FiUser, FiUsers } from 'react-icons/fi';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        role: 'student',
        name: '',
        enrno: '',
        email: '',
        password: '',
        program: 'BCA',
        division: 'C1'
    });
    const [loading, setLoading] = useState(false);

    const divisionOptions = useMemo(() => {
        if (formData.program === 'BSc IT') {
            return ['F1', 'F2'];
        }

        return ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10'];
    }, [formData.program]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            const nextFormData = {
                ...prev,
                [name]: value
            };

            if (name === 'role' && value === 'admin') {
                nextFormData.program = 'admin';
                nextFormData.division = 'admin';
                nextFormData.enrno = '';
            }

            if (name === 'role' && value === 'student') {
                nextFormData.program = 'BCA';
                nextFormData.division = 'C1';
            }

            if (name === 'program' && value === 'BSc IT') {
                nextFormData.division = 'F1';
            }

            if (name === 'program' && value === 'BCA') {
                nextFormData.division = 'C1';
            }

            return nextFormData;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                role: formData.role,
                name: formData.name,
                enrno: formData.role === 'student' ? formData.enrno : undefined,
                email: formData.email,
                password: formData.password,
                program: formData.role === 'student' ? formData.program : undefined,
                division: formData.role === 'student' ? formData.division : undefined
            };

            const response = await authService.register(payload);

            if (response.success) {
                toast.success('Account created successfully!');
                navigate(response.data.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container fade-in">
                <div className="auth-header">
                    <h1>Create Account</h1>
                    <p>Create an admin or student account</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label">
                            <FiUsers /> Account Type
                        </label>
                        <div className="role-switch-group">
                            <label className="role-switch-option">
                                <input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={formData.role === 'student'}
                                    onChange={handleChange}
                                />
                                Student
                            </label>
                            <label className="role-switch-option">
                                <input
                                    type="radio"
                                    name="role"
                                    value="admin"
                                    checked={formData.role === 'admin'}
                                    onChange={handleChange}
                                />
                                Admin
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <FiUser /> Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Enter full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {formData.role === 'student' && (
                        <div className="form-group">
                            <label className="form-label">
                                <FiUser /> Enrollment Number
                            </label>
                            <input
                                type="text"
                                name="enrno"
                                className="form-control"
                                placeholder="Enter enrollment number"
                                value={formData.enrno}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">
                            <FiAtSign /> Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <FiLock /> Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Create password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </div>

                    {formData.role === 'student' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">
                                    <FiBookOpen /> Program
                                </label>
                                <select
                                    name="program"
                                    className="form-control"
                                    value={formData.program}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="BCA">BCA</option>
                                    <option value="BSc IT">BSc IT</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Division</label>
                                <select
                                    name="division"
                                    className="form-control"
                                    value={formData.division}
                                    onChange={handleChange}
                                    required
                                >
                                    {divisionOptions.map((division) => (
                                        <option key={division} value={division}>
                                            {division}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
