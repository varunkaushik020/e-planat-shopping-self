import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();
    return (
        <div className="landing-bg">
            <div className="landing-content">
                <h1>Green Haven</h1>
                <p>Your one-stop shop for beautiful, healthy houseplants. Breathe life into your home with our curated selection!</p>
                <button onClick={() => navigate('/products')}>Get Started</button>
            </div>
        </div>
    );
};

export default LandingPage;
