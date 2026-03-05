import React from 'react';
import './Skeleton.css';

const PropertyCardSkeleton = () => {
    return (
        <div className="property-card" style={{ cursor: 'default' }}>
            <div className="property-image skeleton-pulse skeleton-image"></div>

            <div className="property-content">
                <div className="property-price skeleton-pulse" style={{ height: '2rem', width: '60%', marginBottom: '0.8rem', borderRadius: '4px' }}></div>

                <h3 className="property-title skeleton-pulse skeleton-title"></h3>

                <div className="property-location skeleton-pulse" style={{ height: '1.2rem', width: '40%', marginBottom: '1.5rem', borderRadius: '4px' }}></div>

                <div className="property-footer">
                    <span className="property-bedrooms skeleton-pulse" style={{ height: '1.2rem', width: '30%', borderRadius: '4px' }}></span>
                </div>
            </div>
        </div>
    );
};

export default PropertyCardSkeleton;
