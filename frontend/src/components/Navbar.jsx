import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User as UserIcon, LogOut, Sun, Moon } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import AuthModal from './AuthModal';
import './Navbar.css';

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { user, logoutUser } = useContext(AuthContext);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authMode, setAuthMode] = useState('login');
    const location = useLocation();

    const openAuthModal = (mode) => {
        setAuthMode(mode);
        setIsAuthModalOpen(true);
    };

    const isActive = (path) => location.pathname === path ? 'active-link' : '';

    return (
        <>
            <nav className="navbar glass">
                <div className="container navbar-container">
                    <a href="/" className="logo">
                        <Home size={28} color="#4F46E5" style={{ WebkitTextFillColor: 'initial' }} />
                        Properti
                    </a>
                    <div className="nav-links">
                        <Link to="/buy" className={`nav-link ${isActive('/buy')}`}>Buy</Link>
                        <Link to="/rent" className={`nav-link ${isActive('/rent')}`}>Rent</Link>
                        <Link to="/sell" className={`nav-link ${isActive('/sell')}`}>Sell</Link>

                        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginLeft: '1.5rem', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
                            <button
                                className="theme-toggle"
                                onClick={toggleTheme}
                                aria-label="Toggle Theme"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(var(--text-rgb), 0.05)', color: 'var(--text)', transition: 'all 0.3s ease', cursor: 'pointer', border: '1px solid rgba(var(--text-rgb), 0.1)' }}
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            {user ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span className="user-greeting" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                                        <UserIcon size={18} /> {user.username}
                                    </span>
                                    <button className="btn" style={{ padding: '0.5rem', color: 'var(--text-muted)' }} onClick={logoutUser} title="Logout">
                                        <LogOut size={18} />
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button className="btn" style={{ color: 'var(--text)' }} onClick={() => openAuthModal('login')}>Log in</button>
                                    <button className="btn btn-primary" onClick={() => openAuthModal('register')}>Sign Up</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                initialMode={authMode}
            />
        </>
    );
};

export default Navbar;
