import { useState, useEffect, useCallback } from 'react';
import { fetchAllCountries, fetchCountriesByRegion, fetchCountriesByName } from '../services/countriesApi';

export const useCountries = (search, region) => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // Bonus Feature 1: Debounced search (delay 500ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const loadCountries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data = [];
      
      if (debouncedSearch.length >= 2) {
        data = await fetchCountriesByName(debouncedSearch);
        // Client-side region filter if both search and region are active
        if (region !== 'all' && data.length > 0) {
          data = data.filter(c => c.region.toLowerCase() === region.toLowerCase());
        }
      } else if (region !== 'all') {
        data = await fetchCountriesByRegion(region);
      } else {
        data = await fetchAllCountries();
      }
      
      setCountries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, region]);

  useEffect(() => {
    loadCountries();
    // Re-fetch when debouncedSearch or region changes
  }, [loadCountries]);

  return { countries, loading, error, retry: loadCountries };
};
