import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiUsers, FiShield } from 'react-icons/fi';
import './Home.css';

const Home = () => {
    const features = [
        {
            icon: <FiCheckCircle />,
            title: 'Easy Submission',
            description: 'Submit your projects with just a few clicks. Upload code and documentation seamlessly.'
        },
        {
            icon: <FiUsers />,
            title: 'Track Progress',
            description: 'Monitor your submission status and view admin feedback in real-time.'
        },
        {
            icon: <FiShield />,
            title: 'Secure & Reliable',
            description: 'Your projects are stored securely with enterprise-grade encryption.'
        }
    ];

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-content fade-in">
                    <h1 className="hero-title">
                        Welcome to <br />
                        <span className="gradient-text">Project Submission Portal</span>
                    </h1>
                    <p className="hero-description">
                        A modern platform for students to submit academic projects and for administrators to review them efficiently.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/login" className="btn btn-secondary btn-large">
                            Sign In
                        </Link>
                    </div>
                </div>

                <div className="hero-image">
                    <div className="floating-card card-1">
                        <div className="card-icon">📝</div>
                        <div className="card-text">Submit Projects</div>
                    </div>
                    <div className="floating-card card-2">
                        <div className="card-icon">✅</div>
                        <div className="card-text">Get Approved</div>
                    </div>
                    <div className="floating-card card-3">
                        <div className="card-icon">🎓</div>
                        <div className="card-text">Track Status</div>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <h2 className="section-title">Why Choose Us?</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card card rise-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-content card">
                    <h2>Ready to submit your project?</h2>
                    <p>Join hundreds of students already using our platform</p>
                    <Link to="/login" className="btn btn-primary btn-large glow-pulse">
                        Sign In <FiArrowRight />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
