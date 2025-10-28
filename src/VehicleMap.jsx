import 'leaflet/dist/leaflet.css';

import React, { useEffect, useState, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Polyline,
} from 'react-leaflet';
import L from 'leaflet';
import AnimatedMarker from './components/AnimatedMarker';
import vehicleIcon from './vehicleIcon'; // Make sure this is your custom icon

function VehicleMap() {
  const [route, setRoute] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Load route data
  useEffect(() => {
    fetch('/dummy-route.json')
      .then(res => res.json())
      .then(data => setRoute(data));
  }, []);

  // Simulation loop
  useEffect(() => {
    if (isRunning && route.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => {
          if (prev < route.length - 1) {
            return prev + 1;
          } else {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return prev;
          }
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, route]);

  // Current position for marker
  const currentPosition = route[currentIndex]
    ? { lat: route[currentIndex].latitude, lng: route[currentIndex].longitude }
    : { lat: 17.385044, lng: 78.486671 };

  // Traveled path
  const traveledPath = route.slice(0, currentIndex + 1).map(p => [p.latitude, p.longitude]);

  return (
    <div className="relative h-screen w-screen">
      <MapContainer center={currentPosition} 
      zoom={15} 
      style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* Full route in gray */}
        {route.length > 0 && (
          <Polyline positions={route.map(p => [p.latitude, p.longitude])} color="gray" />
        )}

        {/* Traveled path in red */}
        {traveledPath.length > 1 && (
          <Polyline positions={traveledPath} color="red" />
        )}

        {/* Animated vehicle marker */}
        <AnimatedMarker position={currentPosition} icon={vehicleIcon} duration={1000} />
      </MapContainer>

      {/* Control Panel */}
      <div className="absolute top-4 left-4 bg-white p-4 rounded shadow z-[1000] text-sm">
        <button
          onClick={() => setIsRunning(true)}
          className="mr-2 px-4 py-2 bg-green-500 text-white rounded"
        >
          Start
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            clearInterval(intervalRef.current);
          }}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Stop
        </button>
        <div className="mt-2">
          <p>Lat: {currentPosition.lat}</p>
          <p>Lng: {currentPosition.lng}</p>
          <p>Point: {currentIndex + 1} / {route.length}</p>
        </div>
      </div>
    </div>
  );
}

export default VehicleMap;
