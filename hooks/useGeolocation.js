import { useState, useEffect } from 'react';

export const useGeolocation = () => {
  const [state, setState] = useState({
    city: 'Detecting...',
    country: '',
    error: null,
    loading: true,
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setState(prev => ({ ...prev, error: 'Geolocation not supported', city: 'Unknown Location', loading: false }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const data = await response.json();
          setState({
            city: data.city || data.locality || 'Unknown City',
            country: data.countryName || 'Unknown Country',
            error: null,
            loading: false,
          });
        } catch (err) {
          setState({
            city: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
            country: '(Coords)',
            error: 'Failed to fetch city name',
            loading: false,
          });
        }
      },
      (error) => {
        setState({
          city: 'Location Denied',
          country: '',
          error: error.message,
          loading: false,
        });
      }
    );
  }, []);

  return state;
};
