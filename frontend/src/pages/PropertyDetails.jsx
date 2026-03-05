import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, BedDouble, ArrowLeft, Phone, Mail, CheckCircle } from 'lucide-react';
import PropertyDetailsSkeleton from '../components/Skeletons/PropertyDetailsSkeleton';
import { useApi } from '../hooks/useApi';
import './PropertyDetails.css';

const PropertyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [property, setProperty] = useState(null);
    const [agentContacted, setAgentContacted] = useState(false);
    const { execute, isLoading } = useApi();

    useEffect(() => {
        const fetchDetail = async () => {
            const { data } = await execute(`http://127.0.0.1:8000/api/properties/${id}/`, {
                credentials: 'include'
            });
            if (data) setProperty(data);
        };
        fetchDetail();
    }, [id, execute]);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    };

    if (isLoading) {
        return <PropertyDetailsSkeleton />;
    }

    if (!property) {
        return (
            <div className="container" style={{ textAlign: 'center', paddingTop: '10rem', height: '100vh' }}>
                <div className="text-muted">Property not found.</div>
                <button className="btn btn-primary" onClick={() => navigate(-1)} style={{ marginTop: '1rem' }}>Go Back</button>
            </div>
        );
    }

    return (
        <motion.div
            className="property-details-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ paddingBottom: '6rem' }}
        >
            {/* Header Area */}
            <div className="container details-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={16} /> Back to Search
                </button>
            </div>

            {/* Gallery Section */}
            <div className="container gallery-section">
                <motion.div
                    className="main-image-wrapper glass"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <img src={property.image_url} alt={property.title} className="main-image" />
                    <div className="gallery-badge">{property.type}</div>
                </motion.div>
                <div className="thumbnail-strip">
                    {[1, 2, 3].map((num, i) => (
                        <motion.div
                            key={i}
                            className="thumbnail glass"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                        >
                            <img src={property.image_url} alt="Thumbnail" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Content Layout */}
            <div className="container content-layout">
                {/* Left Side: Details & Specs */}
                <div className="main-content">
                    <div className="glass spec-card">
                        <div className="title-row">
                            <h1 className="title">{property.title}</h1>
                            <div className="price">{formatPrice(property.budget)}</div>
                        </div>
                        <div className="location">
                            <MapPin size={18} /> {property.city}
                        </div>

                        <div className="specs-grid">
                            <div className="spec-item">
                                <BedDouble size={20} />
                                <div>
                                    <div className="spec-label">Bedrooms</div>
                                    <div className="spec-value">{property.bedrooms} Beds</div>
                                </div>
                            </div>
                            <div className="spec-item">
                                <Star size={20} />
                                <div>
                                    <div className="spec-label">Rating</div>
                                    <div className="spec-value">
                                        {property.reviews && property.reviews.length > 0
                                            ? (property.reviews.reduce((a, b) => a + b.rating, 0) / property.reviews.length).toFixed(1)
                                            : "New"}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="description-section">
                            <h2>About this property</h2>
                            <p className="description-text">{property.description}</p>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="glass reviews-card">
                        <h2>User Reviews</h2>
                        {property.reviews && property.reviews.length > 0 ? (
                            <div className="reviews-list">
                                {property.reviews.map(review => (
                                    <div key={review.id} className="review-item">
                                        <div className="review-header">
                                            <strong>{review.user_name}</strong>
                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill={i < review.rating ? "var(--secondary)" : "transparent"} color={i < review.rating ? "var(--secondary)" : "var(--border)"} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="review-comment">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted">No reviews yet for this property.</p>
                        )}
                    </div>
                </div>

                {/* Right Side: Contact sticky form */}
                <div className="sidebar">
                    <motion.div
                        className="glass contact-card sticky"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <h3>Contact Agent</h3>
                        <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                            Interested in this property? Reach out now.
                        </p>

                        {!agentContacted ? (
                            <div className="contact-form">
                                <input type="text" className="input-field" placeholder="Your Name" />
                                <input type="email" className="input-field" placeholder="Email Address" />
                                <textarea className="input-field" rows="3" placeholder="I am interested in..."></textarea>
                                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setAgentContacted(true)}>
                                    <Mail size={16} /> Send Message
                                </button>
                                <button className="btn" style={{ width: '100%', border: '1px solid var(--border)' }}>
                                    <Phone size={16} /> Show Phone Number
                                </button>
                            </div>
                        ) : (
                            <motion.div
                                className="success-message"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                            >
                                <CheckCircle size={32} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
                                <h4>Message Sent!</h4>
                                <p className="text-muted">An agent will contact you shortly.</p>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default PropertyDetails;
