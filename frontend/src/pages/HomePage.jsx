import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import PropertyList from '../components/PropertyList';
import { useApi } from '../hooks/useApi';
import PropertyCardSkeleton from '../components/Skeletons/PropertyCardSkeleton';

const HomePage = ({ defaultType = 'Buy' }) => {
    const [properties, setProperties] = useState([]);
    const { execute, isLoading } = useApi();

    const fetchProperties = async (params = {}) => {
        const urlParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
            if (params[key]) {
                urlParams.append(key, params[key]);
            }
        });

        const { data } = await execute(`http://127.0.0.1:8000/api/properties/?${urlParams.toString()}`, {
            credentials: 'include'
        });

        if (data) setProperties(data);
    };

    useEffect(() => {
        // Reset properties and fetch based on the default property type for the route
        setProperties([]);
        fetchProperties({ type: defaultType });
    }, [defaultType]);

    const handleSearch = (searchParams) => {
        fetchProperties(searchParams);
        document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <Hero onSearch={handleSearch} initialType={defaultType} />
            {isLoading ? (
                <div className="container" style={{ padding: '6rem 2rem' }}>
                    <div className="property-grid">
                        {[1, 2, 3, 4, 5, 6].map(n => <PropertyCardSkeleton key={n} />)}
                    </div>
                </div>
            ) : (
                <PropertyList properties={properties} loading={false} />
            )}
        </>
    );
};

export default HomePage;
