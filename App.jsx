import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import RegionFilter from './components/RegionFilter';
import CountriesList from './components/CountriesList';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import { useCountries } from './hooks/useCountries';

function App() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('all');

  // Using our custom hook to handle fetch logic, state, and debouncing
  const { countries, loading, error, retry } = useCountries(search, region);

  return (
    <div className="app-container">
      <header className="header">
        <h1>🌍 Countries Explorer</h1>
      </header>
      
      <main className="main-content">
        <div className="controls">
          <SearchBar search={search} setSearch={setSearch} />
          <RegionFilter region={region} setRegion={setRegion} />
        </div>

        {/* Conditional Rendering for Loading, Error, and List */}
        {loading && <Loading />}
        {error && !loading && <ErrorMessage message={error} onRetry={retry} />}
        {!loading && !error && <CountriesList countries={countries} />}
      </main>
    </div>
  );
}

export default App;
