import React from 'react';
import { useLoading } from '../context/LoadingContext';
import animation from '../assets/animation.webm';
import './Preloader.css';

const Preloader = ({ initialLoading }) => {
    const { isLoading } = useLoading();
    const show = initialLoading || isLoading;

    if (!show) {
        return null;
    }

    return (
        <div className="preloader-overlay" aria-live="polite" aria-busy="true">
            <div className="preloader-card">
                <video
                    className="preloader-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={animation} type="video/webm" />
                </video>
                <div className="preloader-text">Loading workspace...</div>
            </div>
        </div>
    );
};

export default Preloader;
