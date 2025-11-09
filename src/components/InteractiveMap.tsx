import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { attractions } from '@/data/attractions';
import { apartments } from '@/data/apartments'; // Import apartment data

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom marker icons with different colors for apartments
const createCustomIcon = (color: string, isActive: boolean) => {
  return new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="32" height="48" viewBox="0 0 32 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 48C16 48 32 28 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 28 16 48 16 48Z" fill="${color}"/>
        <circle cx="16" cy="16" r="8" fill="white"/>
      </svg>
    `)}`,
    iconSize: [32, 48],
    iconAnchor: [16, 48],
    popupAnchor: [0, -48],
    className: isActive ? 'z-50' : 'z-auto' // Bring active marker to front
  });
};

// Landmark icon for attractions
const createLandmarkIcon = (emoji: string, isActive: boolean) => {
  return new L.DivIcon({
    html: `
      <div style="
        background: white;
        border: 2px solid ${isActive ? '#3B82F6' : '#9CA3AF'};
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        opacity: ${isActive ? '1' : '0.5'};
        transition: all 0.2s ease-in-out;
      ">
        ${emoji}
      </div>
    `,
    className: 'custom-landmark-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Component to fit bounds only once on mount
const FitBoundsOnce = ({ bounds }: { bounds: L.LatLngBoundsExpression }) => {
  const map = useMap();
  const hasSetBounds = useRef(false);
  
  useEffect(() => {
    if (!hasSetBounds.current) {
      map.fitBounds(bounds, { padding: [80, 80] });
      hasSetBounds.current = true;
    }
  }, [map, bounds]);
  
  return null;
};

// Component to handle zoom controls
const ZoomControls = () => {
  const map = useMap();

  return (
    <div className="absolute bottom-6 right-6 z-[1000] flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="bg-white hover:bg-gray-50 text-gray-700 w-10 h-10 rounded-lg shadow-lg flex items-center justify-center font-bold text-xl transition-colors"
      >
        +
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="bg-white hover:bg-gray-50 text-gray-700 w-10 h-10 rounded-lg shadow-lg flex items-center justify-center font-bold text-xl transition-colors"
      >
        −
      </button>
    </div>
  );
};

type InteractiveMapProps = {
  selectedApartmentId: string | null;
  activeAttractions: Set<string>;
  onSelectApartment: (id: string) => void; // Still needed for apartment marker clicks
};

export const InteractiveMap = ({ selectedApartmentId, activeAttractions, onSelectApartment }: InteractiveMapProps) => {
  // Coordinates for the 3 apartments
  const apartmentMarkers = apartments.map(ap => ({
    ...ap,
    icon: createCustomIcon(ap.color, ap.id === selectedApartmentId)
  }));

  // Reference points for road visualization
  const krakowCenter: [number, number] = [50.0606, 19.9400];
  const wieliczkaArea: [number, number] = [49.9750, 20.0800];

  // Main roads connecting cities
  const road1: [number, number][] = [
    krakowCenter,
    [50.0500, 19.9800],
    [50.0300, 20.0100],
    [50.0100, 20.0300],
    wieliczkaArea
  ];

  const road2: [number, number][] = [
    krakowCenter,
    [50.0400, 19.9900],
    [50.0200, 20.0200],
    [49.9950, 20.0500],
    wieliczkaArea
  ];

  const bounds: L.LatLngBoundsExpression = [
    [49.95, 19.90],
    [50.10, 20.10]
  ];

  return (
    <div className="relative w-full h-[600px] rounded-b-lg overflow-hidden">
      <MapContainer
        center={[50.020, 20.005]}
        zoom={11}
        className="w-full h-full"
        zoomControl={false}
        scrollWheelZoom={true}
      >
        <FitBoundsOnce bounds={bounds} />
        
        {/* Custom styled tile layer */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* Roads */}
        <Polyline
          positions={road1}
          pathOptions={{
            color: '#3B82F6',
            weight: 4,
            opacity: 0.7,
            dashArray: '10, 10'
          }}
        />
        <Polyline
          positions={road2}
          pathOptions={{
            color: '#60A5FA',
            weight: 3,
            opacity: 0.6,
            dashArray: '8, 8'
          }}
        />

        {/* Attraction Markers */}
        {attractions.map((attraction) => {
          const coords: [number, number] = [attraction.coordinates.lat, attraction.coordinates.lng];
          const emoji = attraction.emoji;
          const isActive = activeAttractions?.has(attraction.id);
          
          if (!coords || !emoji) return null;

          return (
            <Marker 
              key={attraction.id}
              position={coords} 
              icon={createLandmarkIcon(emoji, isActive)}
              opacity={isActive ? 1 : 0.5}
            >
              {isActive && (
                <Tooltip permanent direction="top" offset={[0, -20]} className="landmark-tooltip">
                  <div className="font-bold text-sm">{attraction.name}</div>
                </Tooltip>
              )}
              <Popup>
                <div className="text-center p-2">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{attraction.name}</h3>
                  <p className="text-sm text-gray-600">{attraction.location}</p>
                  <p className="text-sm text-gray-600">{attraction.apartmentDistance}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Apartment Markers */}
        {apartmentMarkers.map(ap => (
          <Marker 
            key={ap.id} 
            position={ap.coordinates} 
            icon={ap.icon}
            eventHandlers={{
              click: () => onSelectApartment(ap.id),
            }}
          >
            <Popup>
              <div className="text-center p-2">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{ap.name}</h3>
                <p className="text-sm text-gray-600">{ap.location}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        <ZoomControls />
      </MapContainer>

      {/* Distance indicator */}
      <div className="absolute top-6 left-6 z-[1000] bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          <span className="text-sm font-semibold text-gray-900">~15 km</span>
        </div>
        <p className="text-xs text-gray-600 mt-1">Kraków ↔ Wieliczka</p>
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-6 z-[1000] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-lg">
        <h4 className="text-xs font-semibold text-gray-900 mb-2">Apartamenty:</h4>
        <div className="space-y-2">
          {apartments.map(ap => (
            <div key={ap.id} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ap.color }}></div>
              <span className="text-xs text-gray-700">{ap.name}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-2 mt-2">
          <h4 className="text-xs font-semibold text-gray-900 mb-2">Atrakcje:</h4>
          {attractions.map((attraction) => (
            <div key={attraction.id} className="flex items-center gap-2 mt-1">
              <span className="text-base">{attraction.emoji}</span>
              <span className="text-xs text-gray-700">{attraction.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
