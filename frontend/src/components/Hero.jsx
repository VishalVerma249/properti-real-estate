import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import './Hero.css';

const Hero = ({ onSearch, initialType = 'Buy' }) => {
    const [city, setCity] = useState('');
    const [type, setType] = useState(initialType);
    const [minBudget, setMinBudget] = useState('');
    const [maxBudget, setMaxBudget] = useState('');

    useEffect(() => {
        setType(initialType);
    }, [initialType]);

    const handleSearch = () => {
        onSearch({ city, type, min_budget: minBudget, max_budget: maxBudget });
    };

    return (
        <div className="hero">
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h1 className="hero-title animate-fade-in">Find Your Dream Home in India</h1>
                <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    Discover the best properties in Lucknow, Mathura, and Delhi.
                </p>

                <div className="search-container glass animate-fade-in" style={{ animationDelay: '0.2s' }}>

                    <div className="input-group" style={{ gridColumn: 'span 2' }}>
                        <label className="input-label">Transaction Type</label>
                        <div className="type-toggle">
                            <button
                                className={`type-btn ${type === 'Buy' ? 'active' : ''}`}
                                onClick={() => setType('Buy')}
                            >
                                Buy
                            </button>
                            <button
                                className={`type-btn ${type === 'Rent' ? 'active' : ''}`}
                                onClick={() => setType('Rent')}
                            >
                                Rent
                            </button>
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">City</label>
                        <select
                            className="input-field"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            style={{ appearance: 'none' }}
                        >
                            <option value="">All Cities</option>
                            <option value="Lucknow">Lucknow</option>
                            <option value="Mathura">Mathura</option>
                            <option value="Delhi">Delhi</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Min Budget (₹)</label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="0"
                            value={minBudget}
                            onChange={(e) => setMinBudget(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Max Budget (₹)</label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="Any"
                            value={maxBudget}
                            onChange={(e) => setMaxBudget(e.target.value)}
                        />
                    </div>

                    <button className="btn btn-primary search-btn" onClick={handleSearch}>
                        <Search size={20} />
                        Search
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
