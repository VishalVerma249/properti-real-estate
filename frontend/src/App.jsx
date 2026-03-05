import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SellPage from './pages/SellPage';
import PropertyDetails from './pages/PropertyDetails';
import Hero from './components/Hero';
import PropertyList from './components/PropertyList';
import ParticleBackground from './components/ParticleBackground';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="app">
            <Toaster position="top-center" toastOptions={{ className: 'glass', style: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' } }} />
            <ParticleBackground />
            <Navbar />

            <Routes>
              <Route path="/" element={<Navigate to="/buy" replace />} />
              <Route path="/buy" element={<HomePage defaultType="Buy" />} />
              <Route path="/rent" element={<HomePage defaultType="Rent" />} />
              <Route path="/sell" element={<SellPage />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
            </Routes>

            <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--border)', marginTop: '4rem', color: 'var(--text-muted)' }}>
              <p>© 2026 Properti - Premium Real Estate</p>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
