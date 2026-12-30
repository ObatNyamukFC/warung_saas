/**
 * Location Service
 * Handles geolocation and location-based operations
 */

import type { Coordinates, Location } from '@bip/shared';
import { calculateDistance } from '@bip/shared';

export interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export interface LocationSearchOptions {
  query: string;
  limit?: number;
  radius?: number; // in meters
  types?: string[]; // e.g., ['restaurant', 'store', 'service']
}

export interface NearbySearchOptions {
  coordinates: Coordinates;
  radius: number; // in meters
  types?: string[];
  limit?: number;
}

export class LocationService {
  private watchId?: number;

  /**
   * Get current position
   */
  async getCurrentPosition(
    options: GeolocationOptions = {}
  ): Promise<Coordinates> {
    if (!navigator.geolocation) {
      throw new Error('Geolocation is not supported by this browser');
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude || undefined,
            altitudeAccuracy: position.coords.altitudeAccuracy || undefined,
            heading: position.coords.heading || undefined,
            speed: position.coords.speed || undefined,
          });
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: options.enableHighAccuracy ?? true,
          timeout: options.timeout ?? 10000,
          maximumAge: options.maximumAge ?? 0,
        }
      );
    });
  }

  /**
   * Watch position changes
   */
  watchPosition(
    callback: (coordinates: Coordinates) => void,
    errorCallback?: (error: Error) => void,
    options: GeolocationOptions = {}
  ): void {
    if (!navigator.geolocation) {
      throw new Error('Geolocation is not supported by this browser');
    }

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        callback({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          altitude: position.coords.altitude || undefined,
          altitudeAccuracy: position.coords.altitudeAccuracy || undefined,
          heading: position.coords.heading || undefined,
          speed: position.coords.speed || undefined,
        });
      },
      (error) => {
        errorCallback?.(new Error(`Geolocation error: ${error.message}`));
      },
      {
        enableHighAccuracy: options.enableHighAccuracy ?? true,
        timeout: options.timeout ?? 10000,
        maximumAge: options.maximumAge ?? 1000,
      }
    );
  }

  /**
   * Stop watching position
   */
  clearWatch(): void {
    if (this.watchId !== undefined) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = undefined;
    }
  }

  /**
   * Calculate distance between two coordinates
   */
  calculateDistance(from: Coordinates, to: Coordinates): number {
    return calculateDistance(from, to);
  }

  /**
   * Find locations within radius
   */
  findLocationsWithinRadius(
    center: Coordinates,
    locations: Location[],
    radius: number
  ): Location[] {
    return locations.filter((location) => {
      const distance = this.calculateDistance(center, location.coordinates);
      return distance <= radius;
    });
  }

  /**
   * Sort locations by distance from point
   */
  sortByDistance(
    from: Coordinates,
    locations: Location[]
  ): Array<Location & { distance: number }> {
    return locations
      .map((location) => ({
        ...location,
        distance: this.calculateDistance(from, location.coordinates),
      }))
      .sort((a, b) => a.distance - b.distance);
  }

  /**
   * Get center point of multiple locations
   */
  getCenterPoint(locations: Location[]): Coordinates {
    if (locations.length === 0) {
      throw new Error('Cannot calculate center of empty location array');
    }

    const sum = locations.reduce(
      (acc, location) => ({
        latitude: acc.latitude + location.coordinates.latitude,
        longitude: acc.longitude + location.coordinates.longitude,
      }),
      { latitude: 0, longitude: 0 }
    );

    return {
      latitude: sum.latitude / locations.length,
      longitude: sum.longitude / locations.length,
    };
  }

  /**
   * Check if point is within bounds
   */
  isWithinBounds(
    point: Coordinates,
    bounds: {
      north: number;
      south: number;
      east: number;
      west: number;
    }
  ): boolean {
    return (
      point.latitude <= bounds.north &&
      point.latitude >= bounds.south &&
      point.longitude <= bounds.east &&
      point.longitude >= bounds.west
    );
  }

  /**
   * Get bounding box for radius
   */
  getBoundingBox(
    center: Coordinates,
    radius: number
  ): {
    north: number;
    south: number;
    east: number;
    west: number;
  } {
    // Approximate degrees per meter
    const latDegreePerMeter = 1 / 111320;
    const lonDegreePerMeter = 1 / (111320 * Math.cos((center.latitude * Math.PI) / 180));

    const latOffset = radius * latDegreePerMeter;
    const lonOffset = radius * lonDegreePerMeter;

    return {
      north: center.latitude + latOffset,
      south: center.latitude - latOffset,
      east: center.longitude + lonOffset,
      west: center.longitude - lonOffset,
    };
  }

  /**
   * Geocode address to coordinates
   * Note: This would typically use a geocoding API like Google Maps, Mapbox, etc.
   */
  async geocode(address: string): Promise<Coordinates> {
    // This is a placeholder - implement with actual geocoding service
    throw new Error('Geocoding service not implemented. Use Google Maps or Mapbox API.');
  }

  /**
   * Reverse geocode coordinates to address
   * Note: This would typically use a reverse geocoding API
   */
  async reverseGeocode(coordinates: Coordinates): Promise<string> {
    // This is a placeholder - implement with actual reverse geocoding service
    throw new Error('Reverse geocoding service not implemented. Use Google Maps or Mapbox API.');
  }

  /**
   * Search for places near location
   * Note: This would typically use a places API like Google Places, Foursquare, etc.
   */
  async searchNearby(options: NearbySearchOptions): Promise<Location[]> {
    // This is a placeholder - implement with actual places API
    throw new Error('Places search not implemented. Use Google Places or Foursquare API.');
  }

  /**
   * Get location details
   * Note: This would typically use a places details API
   */
  async getLocationDetails(locationId: string): Promise<Location> {
    // This is a placeholder - implement with actual places details API
    throw new Error('Location details not implemented. Use Google Places API.');
  }
}

// Made with Bob
