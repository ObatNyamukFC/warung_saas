/**
 * useLocation Hook
 * Manages geolocation operations
 */

import { useState, useEffect, useCallback } from 'react';

export interface Coordinates {
  lat: number;
  lng: number;
  accuracy?: number;
}

export interface LocationError {
  code: number;
  message: string;
}

export interface UseLocationReturn {
  coordinates: Coordinates | null;
  address: string | null;
  isLoading: boolean;
  error: LocationError | null;
  getCurrentLocation: () => Promise<Coordinates>;
  getAddressFromCoordinates: (coords: Coordinates) => Promise<string>;
  getCoordinatesFromAddress: (address: string) => Promise<Coordinates>;
}

export function useLocation(): UseLocationReturn {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<LocationError | null>(null);

  /**
   * Get current location from browser
   */
  const getCurrentLocation = useCallback(async (): Promise<Coordinates> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const error: LocationError = {
          code: 0,
          message: 'Geolocation is not supported by your browser',
        };
        setError(error);
        reject(error);
        return;
      }

      setIsLoading(true);
      setError(null);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: Coordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
          };
          setCoordinates(coords);
          setIsLoading(false);
          resolve(coords);
        },
        (err) => {
          const error: LocationError = {
            code: err.code,
            message: err.message,
          };
          setError(error);
          setIsLoading(false);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    });
  }, []);

  /**
   * Get address from coordinates using reverse geocoding
   */
  const getAddressFromCoordinates = useCallback(
    async (coords: Coordinates): Promise<string> => {
      try {
        setIsLoading(true);
        setError(null);

        // Using Nominatim (OpenStreetMap) for reverse geocoding
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lng}&zoom=18&addressdetails=1`,
          {
            headers: {
              'User-Agent': 'BIP-App/1.0',
            },
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch address');
        }

        const data = await response.json();
        const addressStr = data.display_name || 'Unknown location';
        
        setAddress(addressStr);
        setIsLoading(false);
        
        return addressStr;
      } catch (err: any) {
        const error: LocationError = {
          code: -1,
          message: err.message || 'Failed to get address',
        };
        setError(error);
        setIsLoading(false);
        throw error;
      }
    },
    []
  );

  /**
   * Get coordinates from address using geocoding
   */
  const getCoordinatesFromAddress = useCallback(
    async (address: string): Promise<Coordinates> => {
      try {
        setIsLoading(true);
        setError(null);

        // Using Nominatim (OpenStreetMap) for geocoding
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address
          )}&limit=1`,
          {
            headers: {
              'User-Agent': 'BIP-App/1.0',
            },
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch coordinates');
        }

        const data = await response.json();
        
        if (!data || data.length === 0) {
          throw new Error('Address not found');
        }

        const coords: Coordinates = {
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
        };

        setCoordinates(coords);
        setAddress(address);
        setIsLoading(false);

        return coords;
      } catch (err: any) {
        const error: LocationError = {
          code: -1,
          message: err.message || 'Failed to get coordinates',
        };
        setError(error);
        setIsLoading(false);
        throw error;
      }
    },
    []
  );

  /**
   * Watch position changes
   */
  useEffect(() => {
    let watchId: number | null = null;

    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCoordinates({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
        },
        (err) => {
          console.error('Watch position error:', err);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000, // Cache for 1 minute
        }
      );
    }

    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, []);

  return {
    coordinates,
    address,
    isLoading,
    error,
    getCurrentLocation,
    getAddressFromCoordinates,
    getCoordinatesFromAddress,
  };
}

// Made with Bob
