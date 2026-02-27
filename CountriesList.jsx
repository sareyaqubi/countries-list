import React from 'react';
import CountryCard from './CountryCard';

export default function CountriesList({ countries }) {
  // Bonus Feature 2: "No results found" UI
  if (!countries || countries.length === 0) {
    return (
      <div className="no-results">
        <p>No countries found. 🤷‍♂️</p>
        <p className="no-results-sub">Try adjusting your search term or region filter.</p>
      </div>
    );
  }

  return (
    <div className="countries-grid">
      {countries.map((country) => (
        // Using cca3 (Country Code) as a unique key
        <CountryCard key={country.cca3 || country.name.common} country={country} />
      ))}
    </div>
  );
}
