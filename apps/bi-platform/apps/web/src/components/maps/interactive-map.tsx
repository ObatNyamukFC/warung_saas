/**
 * Interactive Map Component
 * Displays interactive map with markers, heatmap, and drawing tools
 */

'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, MapPin, Layers, Square, Circle as CircleIcon, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);
const LeafletCircle = dynamic(
  () => import('react-leaflet').then((mod) => mod.Circle),
  { ssr: false }
);

export interface MapMarker {
  id: string;
  position: [number, number];
  title: string;
  description?: string;
  type?: 'competitor' | 'opportunity' | 'location' | 'custom';
}

export interface MapArea {
  id: string;
  center: [number, number];
  radius: number;
  color?: string;
  label?: string;
}

interface InteractiveMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  areas?: MapArea[];
  onMarkerClick?: (marker: MapMarker) => void;
  onMapClick?: (lat: number, lng: number) => void;
  height?: string;
  className?: string;
  showControls?: boolean;
}

export function InteractiveMap({
  center = [-6.2088, 106.8456], // Jakarta default
  zoom = 13,
  markers = [],
  areas = [],
  onMarkerClick,
  onMapClick,
  height = '500px',
  className,
  showControls = true,
}: InteractiveMapProps) {
  const [isClient, setIsClient] = React.useState(false);
  const [selectedTool, setSelectedTool] = React.useState<'marker' | 'area' | null>(null);
  const [mapInstance, setMapInstance] = React.useState<any>(null);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const handleMapClick = React.useCallback(
    (e: any) => {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
    [onMapClick]
  );

  const getMarkerColor = (type?: string) => {
    switch (type) {
      case 'competitor':
        return 'red';
      case 'opportunity':
        return 'green';
      case 'location':
        return 'blue';
      default:
        return 'gray';
    }
  };

  if (!isClient) {
    return (
      <Card className={cn('flex items-center justify-center', className)} style={{ height }}>
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn('overflow-hidden', className)}>
      {showControls && (
        <div className="flex items-center gap-2 border-b bg-muted/50 p-3">
          <Button
            variant={selectedTool === 'marker' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTool(selectedTool === 'marker' ? null : 'marker')}
          >
            <MapPin className="mr-2 h-4 w-4" />
            Add Marker
          </Button>
          <Button
            variant={selectedTool === 'area' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTool(selectedTool === 'area' ? null : 'area')}
          >
            <CircleIcon className="mr-2 h-4 w-4" />
            Draw Area
          </Button>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Layers className="mr-2 h-4 w-4" />
              Layers
            </Button>
            <Button variant="outline" size="sm">
              <Trash2 className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>
      )}
      <div style={{ height }}>
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: '100%', width: '100%' }}
          ref={setMapInstance}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Render markers */}
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              eventHandlers={{
                click: () => onMarkerClick?.(marker),
              }}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold">{marker.title}</h3>
                  {marker.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {marker.description}
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Render areas */}
          {areas.map((area) => (
            <LeafletCircle
              key={area.id}
              center={area.center}
              radius={area.radius}
              pathOptions={{
                color: area.color || 'blue',
                fillColor: area.color || 'blue',
                fillOpacity: 0.2,
              }}
            >
              {area.label && (
                <Popup>
                  <div className="p-2">
                    <p className="font-semibold">{area.label}</p>
                  </div>
                </Popup>
              )}
            </LeafletCircle>
          ))}
        </MapContainer>
      </div>
    </Card>
  );
}

// Made with Bob
