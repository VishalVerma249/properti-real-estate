import React from 'react';
import './Skeleton.css';
import '../../pages/PropertyDetails.css';

const PropertyDetailsSkeleton = () => {
    return (
        <div className="property-details-page page-transition">
            <div className="content-container">

                {/* Hero Image Skeleton */}
                <div className="details-hero">
                    <div className="hero-image skeleton-pulse" style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-lg)' }}></div>
                </div>

                <div className="details-grid">
                    {/* Main Content Skeleton */}
                    <div className="details-main">
                        <div className="details-header" style={{ borderBottom: 'none' }}>
                            <div className="skeleton-pulse" style={{ height: '2.5rem', width: '80%', marginBottom: '1rem', borderRadius: '4px' }}></div>
                            <div className="skeleton-pulse" style={{ height: '1.5rem', width: '30%', borderRadius: '4px' }}></div>
                        </div>

                        <div className="details-section">
                            <h2 style={{ marginBottom: '1.5rem' }}>Description</h2>
                            <div className="skeleton-pulse skeleton-text"></div>
                            <div className="skeleton-pulse skeleton-text"></div>
                            <div className="skeleton-pulse skeleton-text"></div>
                            <div className="skeleton-pulse skeleton-text" style={{ width: '80%' }}></div>
                        </div>
                    </div>

                    {/* Sidebar Skeleton */}
                    <div className="details-sidebar">
                        <div className="contact-card glass-panel">
                            <div className="skeleton-pulse" style={{ height: '2.5rem', width: '100%', marginBottom: '1rem', borderRadius: '4px' }}></div>
                            <div className="skeleton-pulse skeleton-text" style={{ marginBottom: '2rem' }}></div>
                            <div className="skeleton-pulse" style={{ height: '3rem', width: '100%', borderRadius: 'var(--radius-md)' }}></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PropertyDetailsSkeleton;
