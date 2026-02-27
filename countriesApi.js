const BASE_URL = 'https://restcountries.com/v3.1';

export const fetchAllCountries = async () => {
  const response = await fetch(`${BASE_URL}/all`);
  if (!response.ok) throw new Error('Failed to fetch countries data.');
  return response.json();
};

export const fetchCountriesByRegion = async (region) => {
  if (region === 'all') return fetchAllCountries();
  const response = await fetch(`${BASE_URL}/region/${region}`);
  if (!response.ok) throw new Error(`Failed to fetch countries in ${region}.`);
  return response.json();
};

export const fetchCountriesByName = async (name) => {
  const response = await fetch(`${BASE_URL}/name/${name}`);
  if (response.status === 404) return []; // Return empty array if not found
  if (!response.ok) throw new Error('Failed to search for country.');
  return response.json();
};
