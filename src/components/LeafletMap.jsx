import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon assets in Leaflet when bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Leaflet DivIcons with CSS pulsing rings
const createPulseIcon = (colorClass, pingColorClass) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div className="relative flex items-center justify-center h-7 w-7">
        <span className="absolute inline-flex h-full w-full rounded-full ${pingColorClass} opacity-75 animate-ping"></span>
        <span className="relative inline-flex h-4 w-4 rounded-full ${colorClass} stroke-2 stroke-white border-2 border-white shadow-lg"></span>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
};

const validatedIcon = createPulseIcon('bg-emerald-500', 'bg-emerald-400');
const anomalyIcon = createPulseIcon('bg-rose-600', 'bg-rose-500');
const degradedIcon = createPulseIcon('bg-amber-500', 'bg-amber-400');

export default function LeafletMap({ mapLayer = 'ALL', onSelectAsset }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const [activeTileProvider, setActiveTileProvider] = useState('CartoVoyager');

  // Dummy Geospatial Sector Polygons over India Subcontinent
  const sectorPolygons = [
    {
      id: 'himalayan-frontier',
      name: 'Sector 7-G Northern Command (Anomaly Grid)',
      status: 'Signal Attenuation / Sensor Drift',
      pass: 'High-Altitude Frontier Mesh',
      throughput: '32%',
      type: 'ANOMALY',
      color: '#e11d48',
      fillColor: '#fda4af',
      fillOpacity: 0.35,
      coordinates: [
        [34.5, 74.0],
        [35.8, 77.2],
        [33.2, 79.8],
        [31.2, 76.5],
      ],
    },
    {
      id: 'central-gangetic-plain',
      name: 'Central Indo-Gangetic Plains Grid',
      status: 'Optimal',
      pass: 'Atmospheric Weather & Soil Mesh',
      throughput: '98%',
      type: 'VALIDATED',
      color: '#059669',
      fillColor: '#a7f3d0',
      fillOpacity: 0.25,
      coordinates: [
        [28.8, 77.0],
        [29.2, 84.5],
        [25.0, 87.0],
        [23.5, 78.8],
      ],
    },
    {
      id: 'western-maritime-zone',
      name: 'Western Maritime IoT Sector (Gujarat)',
      status: 'Degraded Connectivity',
      pass: 'Rann of Kutch Coastal Gateway',
      throughput: '62%',
      type: 'ANOMALY',
      color: '#d97706',
      fillColor: '#fde68a',
      fillOpacity: 0.3,
      coordinates: [
        [24.5, 68.8],
        [24.2, 73.2],
        [20.5, 73.0],
        [20.0, 69.2],
      ],
    },
    {
      id: 'peninsular-deep-south',
      name: 'Peninsular Command Sector (South)',
      status: 'Operational',
      pass: 'EOS-7 Satellite Primary Corridor',
      throughput: '94%',
      type: 'VALIDATED',
      color: '#2563eb',
      fillColor: '#bfdbfe',
      fillOpacity: 0.25,
      coordinates: [
        [15.2, 74.0],
        [14.2, 79.8],
        [8.4, 77.6],
        [11.2, 74.8],
      ],
    },
  ];

  // Dummy Marker Telemetry Assets
  const markerAssets = [
    {
      id: 'eos-7',
      name: 'EOS-7 Satellite Feed',
      status: 'Operational',
      pass: 'Sector 7-G Orbital Pass Active',
      throughput: '72%',
      type: 'VALIDATED',
      lat: 12.9716,
      lng: 77.5946,
      icon: validatedIcon,
      sector: 'Peninsular Command',
    },
    {
      id: 'sensor-47',
      name: 'Sensor Node-47 Ground Mesh',
      status: 'Signal Attenuation / Drift',
      pass: 'Northern Command Sector 7-G',
      throughput: '32%',
      type: 'ANOMALY',
      lat: 34.0837,
      lng: 74.7973,
      icon: anomalyIcon,
      sector: 'Himalayan Frontier',
    },
    {
      id: 'weather-12',
      name: 'NOAA Weather API Hub-12',
      status: 'Optimal',
      pass: 'Indo-Gangetic Atmospheric Feed',
      throughput: '98%',
      type: 'VALIDATED',
      lat: 26.8467,
      lng: 80.9462,
      icon: validatedIcon,
      sector: 'Central Plains',
    },
    {
      id: 'maritime-iot',
      name: 'Maritime IoT Coastal Mesh',
      status: 'Degraded Connectivity',
      pass: 'Rann of Kutch / Arabian Sea',
      throughput: '62%',
      type: 'ANOMALY',
      lat: 22.2587,
      lng: 71.1924,
      icon: degradedIcon,
      sector: 'Western Maritime Zone',
    },
    {
      id: 'gis-radar',
      name: 'GIS Cadastral Radar Grid-04',
      status: 'Stable',
      pass: 'Bay of Bengal Radar Sweep',
      throughput: '100%',
      type: 'VALIDATED',
      lat: 20.2961,
      lng: 85.8245,
      icon: validatedIcon,
      sector: 'Eastern Sector',
    },
  ];

  // Initialize Map Instance
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Centered over India Subcontinent
    const map = L.map(mapContainerRef.current, {
      center: [22.5937, 78.9629],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initial Base Tile Layer
    const tileLayer = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
        maxZoom: 18,
      }
    ).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    layerGroupRef.current = layerGroup;
    mapInstanceRef.current = { map, tileLayer };

    // Force tile recalculation on render
    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      map.remove();
    };
  }, []);

  // Handle Tile Provider Switching
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const { map, tileLayer } = mapInstanceRef.current;

    map.removeLayer(tileLayer);

    let newUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    if (activeTileProvider === 'CartoDark') {
      newUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    } else if (activeTileProvider === 'OSM') {
      newUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }

    const newTileLayer = L.tileLayer(newUrl, {
      attribution: '&copy; OpenStreetMap / CARTO',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current.tileLayer = newTileLayer;
  }, [activeTileProvider]);

  // Render Polygons and Markers based on mapLayer Filter
  useEffect(() => {
    if (!layerGroupRef.current) return;

    const layerGroup = layerGroupRef.current;
    layerGroup.clearLayers();

    // 1. Render Polygons
    sectorPolygons.forEach((poly) => {
      if (mapLayer === 'VALIDATED' && poly.type !== 'VALIDATED') return;
      if (mapLayer === 'ANOMALY' && poly.type !== 'ANOMALY') return;

      const polygon = L.polygon(poly.coordinates, {
        color: poly.color,
        fillColor: poly.fillColor,
        fillOpacity: poly.fillOpacity,
        weight: 2,
        dashArray: poly.type === 'ANOMALY' ? '5, 5' : null,
      });

      polygon.bindPopup(`
        <div class="p-1 font-sans text-xs">
          <div class="font-bold text-slate-950 text-sm mb-1">${poly.name}</div>
          <div class="text-slate-600 mb-1">Status: <span class="font-semibold text-[#0b1c30]">${poly.status}</span></div>
          <div class="text-slate-600 mb-2">Throughput: <span class="font-bold">${poly.throughput}</span></div>
          <button id="inspect-poly-${poly.id}" class="w-full rounded bg-slate-950 px-2 py-1 font-semibold text-white text-[11px] hover:bg-slate-800">
            Inspect Sector Telemetry
          </button>
        </div>
      `);

      polygon.on('popupopen', () => {
        const btn = document.getElementById(`inspect-poly-${poly.id}`);
        if (btn) {
          btn.onclick = () => {
            if (onSelectAsset) {
              onSelectAsset({
                name: poly.name,
                status: poly.status,
                pass: poly.pass,
                throughput: poly.throughput,
              });
            }
          };
        }
      });

      layerGroup.addLayer(polygon);
    });

    // 2. Render Markers
    markerAssets.forEach((asset) => {
      if (mapLayer === 'VALIDATED' && asset.type !== 'VALIDATED') return;
      if (mapLayer === 'ANOMALY' && asset.type !== 'ANOMALY') return;

      const marker = L.marker([asset.lat, asset.lng], { icon: asset.icon });

      marker.bindPopup(`
        <div class="p-1 font-sans text-xs">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">${asset.sector}</div>
          <div class="font-bold text-slate-950 text-sm mb-1">${asset.name}</div>
          <div class="text-slate-600 mb-1">Status: <span class="font-semibold ${asset.type === 'ANOMALY' ? 'text-rose-600' : 'text-emerald-600'}">${asset.status}</span></div>
          <div class="text-slate-600 mb-2">Pass: ${asset.pass}</div>
          <button id="inspect-marker-${asset.id}" class="w-full rounded bg-slate-950 px-2.5 py-1 font-semibold text-white text-[11px] hover:bg-slate-800 transition-colors">
            Inspect Telemetry Stream
          </button>
        </div>
      `);

      marker.on('click', () => {
        if (onSelectAsset) {
          onSelectAsset({
            name: asset.name,
            status: asset.status,
            pass: asset.pass,
            throughput: asset.throughput,
          });
        }
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`inspect-marker-${asset.id}`);
        if (btn) {
          btn.onclick = () => {
            if (onSelectAsset) {
              onSelectAsset({
                name: asset.name,
                status: asset.status,
                pass: asset.pass,
                throughput: asset.throughput,
              });
            }
          };
        }
      });

      layerGroup.addLayer(marker);
    });
  }, [mapLayer, onSelectAsset]);

  return (
    <div className="relative h-full w-full flex flex-col overflow-hidden select-none">
      {/* Map Control Floating Header */}
      <div className="absolute top-3 left-4 z-[1000] flex flex-wrap items-center gap-2 rounded-xl border border-[#c6c6cd] bg-white/95 px-3 py-2 shadow-md backdrop-blur">
        <div className="text-[11px] font-bold text-[#0b1c30] tracking-tight">Leaflet Live Geospatial Layer</div>
        <div className="h-4 w-px bg-slate-300" />
        <div className="flex items-center gap-1">
          {[
            { id: 'CartoVoyager', label: 'Voyager' },
            { id: 'CartoDark', label: 'Dark' },
            { id: 'OSM', label: 'OSM' },
          ].map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => setActiveTileProvider(provider.id)}
              className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                activeTileProvider === provider.id
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {provider.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leaflet Map DOM Container */}
      <div ref={mapContainerRef} className="h-full w-full flex-1 min-h-[440px] bg-slate-100" />
    </div>
  );
}
