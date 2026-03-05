import React, { useContext, useState } from 'react';
import { X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
    const { googleLogin } = useContext(AuthContext);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleGoogleSuccess = async (credentialResponse) => {
        const result = await googleLogin(credentialResponse);
        if (result.success) {
            onClose();
        } else {
            setError(result.error);
        }
    };

    const handleGoogleError = () => {
        setError("Google authentication failed.");
    };

    return (
        <div className="modal-overlay animate-fade-in" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <X size={24} />
                </button>

                <h2 className="modal-title">Sign In to Properti</h2>

                {error && <div className="auth-error">{error}</div>}

                <div className="auth-form" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                        Welcome back! Please sign in with your Google account to manage your listings.
                    </p>

                    <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                        theme="filled_black"
                        shape="pill"
                        size="large"
                    />
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
