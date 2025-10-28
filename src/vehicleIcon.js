import L from 'leaflet';

const vehicleIcon = L.icon({
  iconUrl: '/vehicle-icon.png', // Make sure this image exists in public/
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

export default vehicleIcon;
