import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import './SellPage.css';

const SellPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        type: 'Buy',
        city: 'Lucknow',
        budget: '',
        bedrooms: '1',
        description: '',
        image_url: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please log in to list a property.");
            return;
        }

        // Real-time Validations
        if (Number(formData.budget) <= 0) {
            toast.error("Price/Rent must be a positive number.");
            return;
        }
        if (Number(formData.bedrooms) <= 0) {
            toast.error("Bedrooms must be at least 1.");
            return;
        }
        if (!formData.image_url.startsWith('http://') && !formData.image_url.startsWith('https://')) {
            toast.error("Please enter a valid Image URL.");
            return;
        }

        setIsSubmitting(true);
        const toastId = toast.loading('Listing your property...');

        try {
            const response = await fetch('http://127.0.0.1:8000/api/properties/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
                credentials: 'include'
            });

            if (response.ok) {
                toast.success('Property successfully listed!', { id: toastId });
                navigate('/');
            } else {
                toast.error('Failed to list the property. Please check your data.', { id: toastId });
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error('Submission error:', error);
            toast.error('An error occurred while submitting.', { id: toastId });
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            className="sell-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <div className="sell-header animate-fade-in">
                    <h1 className="sell-title">List Your Property</h1>
                    <p className="text-muted">Reach millions of buyers and tenants across India.</p>
                </div>

                <motion.div
                    className="sell-form-container glass"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                >
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        <div className="input-group">
                            <label className="input-label">Property Title</label>
                            <input type="text" className="input-field" placeholder="e.g. Spacious 3BHK Apartment" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group">
                                <label className="input-label">Listing Type</label>
                                <select className="input-field" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                                    <option value="Buy">For Sale</option>
                                    <option value="Rent">For Rent</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">City</label>
                                <select className="input-field" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })}>
                                    <option value="Lucknow">Lucknow</option>
                                    <option value="Mathura">Mathura</option>
                                    <option value="Delhi">Delhi</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group">
                                <label className="input-label">Expected Price/Rent (₹)</label>
                                <input type="number" className="input-field" value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Bedrooms</label>
                                <input type="number" className="input-field" min="1" max="10" value={formData.bedrooms} onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })} required />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Image URL</label>
                            <div className="image-input-container">
                                <input
                                    type="url"
                                    className="input-field"
                                    placeholder="https://images.unsplash.com/photo-..."
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    style={{ paddingRight: '12px' }}
                                    required
                                />
                            </div>

                            {/* Real-time Image Preview */}
                            <AnimatePresence>
                                {formData.image_url && (
                                    <motion.div
                                        className="image-preview glass"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <div className="preview-label">
                                            <ImageIcon size={14} /> Preview
                                        </div>
                                        <img
                                            src={formData.image_url}
                                            alt="Property Preview"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                            onLoad={(e) => { e.target.style.display = 'block'; }}
                                            className="preview-img"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea className="input-field" rows="4" placeholder="Describe the property details, amenities, etc." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary sell-submit-btn" disabled={isSubmitting}>
                            {user ? (isSubmitting ? 'Processing...' : 'Submit Listing') : 'Login to Submit'}
                        </button>
                    </form>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SellPage;
