import React, { useEffect, useState } from 'react';
import { calculateSpeedKmH } from './utils';

import { MapContainer, TileLayer, Polyline, Popup } from 'react-leaflet';
import AnimatedMarker from './components/AnimatedMarker'; // if you're using it
import 'leaflet/dist/leaflet.css';

export default function VehicleMap() {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
const speed = calculateSpeedKmH(currentIndex, routeData);
const timestamp = routeData[currentIndex]?.timestamp || '';


  // ✅ Add this useEffect to fetch data from your Node backend

useEffect(() => {
  let interval: NodeJS.Timeout;

  if (isPlaying) {
    interval = setInterval(() => {
      setCurrentIndex((prev) => Math.min(prev + 1, routeData.length - 1));
    }, 1000);
  }

  return () => clearInterval(interval);
}, [isPlaying, routeData]);

  useEffect(() => {
    async function fetchRoute() {
      try {
        const response = await fetch('http://localhost:3001/api/route');
        const data = await response.json();
        setRouteData(data);
      } catch (error) {
        console.error('Failed to fetch route:', error);
      }
    }

    fetchRoute();
  }, []);
  
  // ✅ You can now use routeData in your map rendering logic
  const currentPosition = routeData[currentIndex];

  return (
<>
<div className="absolute top-4 left-4 bg-white p-4 rounded shadow-md z-[1000]">
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        {isPlaying ? 'Pause' : 'Start'}
      </button>
</div>
<div className="absolute top-4 right-4 bg-white p-4 rounded shadow-md z-[1000]">
  <p><strong>Speed:</strong> {speed} km/h</p>
  <p><strong>Time:</strong> {new Date(timestamp).toLocaleTimeString()}</p>
</div>

    <MapContainer center={[17.385044, 78.486671]} zoom={13} style={{ height: '100vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {routeData.length > 0 && (
        <>
          <Polyline
            positions={routeData.slice(0, currentIndex + 1).map(p => [p.lat, p.lng])}
            color="blue"
          />
          <AnimatedMarker position={[currentPosition.lat, currentPosition.lng]} />
        </>
      )}
    </MapContainer>
</>
  );
}
