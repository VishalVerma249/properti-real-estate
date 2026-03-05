import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, BedDouble } from 'lucide-react';
import { motion } from 'framer-motion';
import './PropertyList.css';

const PropertyList = ({ properties, loading }) => {
    const navigate = useNavigate();
    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    };

    if (loading) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
                <div className="text-muted">Loading properties...</div>
            </div>
        );
    }

    if (properties.length === 0) {
        return (
            <div className="container no-results">
                <p>No properties found matching your criteria.</p>
            </div>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <div className="container" id="properties">
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Available Properties</h2>
            <motion.div
                className="property-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {properties.map((property) => (
                    <motion.div
                        key={property.id}
                        className="property-card glass"
                        variants={itemVariants}
                        onClick={() => navigate(`/property/${property.id}`)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="property-image-container">
                            <span className="property-badge">For {property.type}</span>
                            <img src={property.image_url} alt={property.title} className="property-image" />
                        </div>

                        <div className="property-content">
                            <div className="property-price">
                                {formatPrice(property.budget)}
                                {property.type === 'Rent' && <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/mo</span>}
                            </div>

                            <h3 className="property-title">{property.title}</h3>

                            <div className="property-location">
                                <MapPin size={16} />
                                {property.city}
                            </div>

                            <div className="property-amenities">
                                <div className="amenity">
                                    <BedDouble size={18} />
                                    {property.bedrooms} Beds
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default PropertyList;
