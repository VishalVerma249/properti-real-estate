import React, { createContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/auth/me/', {
                credentials: 'include'
            });
            if (response.ok) {
                const data = await response.json();
                setUser(data);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Check auth error', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const googleLogin = async (credentialResponse) => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/auth/google/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credential: credentialResponse.credential }),
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data.user);
                toast.success('Successfully logged in with Google!');
                return { success: true };
            } else {
                const data = await response.json();
                return { success: false, error: data.error || 'Google login failed' };
            }
        } catch (error) {
            return { success: false, error: 'Network error during login' };
        }
    };

    const logoutUser = async () => {
        try {
            await fetch('http://127.0.0.1:8000/api/auth/logout/', {
                method: 'POST',
                credentials: 'include'
            });
            setUser(null);
            toast.success('Logged out successfully');
        } catch (error) {
            console.error('Logout error', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, googleLogin, logoutUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
