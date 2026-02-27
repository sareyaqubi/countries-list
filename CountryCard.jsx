import React from 'react';

export default function CountryCard({ country }) {
  // Safe fallback for missing data as requested
  const name = country.name?.common || 'Unknown';
  const region = country.region || 'N/A';
  const population = country.population?.toLocaleString() || 'N/A';
  const flagUrl = country.flags?.png || country.flags?.svg;

  return (
    <div className="country-card">
      <img src={flagUrl} alt={`Flag of ${name}`} loading="lazy" className="country-flag" />
      <div className="card-content">
        <h3>{name}</h3>
        <p><strong>Region:</strong> {region}</p>
        <p><strong>Population:</strong> {population}</p>
      </div>
    </div>
  );
}
