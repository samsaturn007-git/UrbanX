import { useState } from 'react';
import { CircleMarker, MapContainer, TileLayer, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Card } from '@/components/ui/card';
import { useCity } from '@/contexts/CityContext';

const cityData = {
  Borivali: {
    center: { lat: 19.2335, lng: 72.8474 },
    heatmapData: [
      { lat: 19.2335, lng: 72.8474, weight: 0.9, label: 'Station Area' },
      { lat: 19.2310, lng: 72.8460, weight: 0.7, label: 'Market Complex' },
      { lat: 19.2360, lng: 72.8490, weight: 0.5, label: 'Residential Area' },
      { lat: 19.2320, lng: 72.8440, weight: 0.8, label: 'Shopping District' },
      { lat: 19.2380, lng: 72.8450, weight: 0.6, label: 'Business Hub' }
    ]
  },
  Thane: {
    center: { lat: 19.2183, lng: 72.9780 },
    heatmapData: [
      { lat: 19.2183, lng: 72.9780, weight: 0.8, label: 'Lake City Mall' },
      { lat: 19.2150, lng: 72.9760, weight: 0.9, label: 'Station Complex' },
      { lat: 19.2200, lng: 72.9800, weight: 0.7, label: 'Business District' },
      { lat: 19.2170, lng: 72.9740, weight: 0.6, label: 'Market Area' },
      { lat: 19.2220, lng: 72.9770, weight: 0.5, label: 'Residential Zone' }
    ]
  },
  Kalyan: {
    center: { lat: 19.2403, lng: 73.1305 },
    heatmapData: [
      { lat: 19.2403, lng: 73.1305, weight: 0.8, label: 'Kalyan Station' },
      { lat: 19.2350, lng: 73.1290, weight: 0.6, label: 'Market Area' },
      { lat: 19.2420, lng: 73.1320, weight: 0.7, label: 'Shopping District' },
      { lat: 19.2380, lng: 73.1340, weight: 0.5, label: 'Residential Area' },
      { lat: 19.2410, lng: 73.1280, weight: 0.4, label: 'Business District' }
    ]
  }
};

type City = keyof typeof cityData;
const cities = Object.keys(cityData) as City[];

function DistrictMap({ city, compact }: { city: City; compact: boolean }) {
  const { center, heatmapData } = cityData[city];
  const [offline, setOffline] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const points = compact ? heatmapData.slice(0, 3) : heatmapData;

  return (
    <div className="relative isolate">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={compact ? 14 : 15}
        scrollWheelZoom={false}
        zoomControl={!compact}
        className={compact ? 'h-[200px] rounded-lg' : 'h-[400px] rounded-lg'}
      >
        <TileLayer
          key={attempt}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{
            tileerror: () => setOffline(true),
            tileload: () => setOffline(false),
          }}
        />
        {points.map(({ lat, lng, weight, label }) => (
          <CircleMarker
            key={label}
            center={[lat, lng]}
            radius={(compact ? 12 : 22) * weight}
            pathOptions={{ color: '#fff', weight: 2, fillOpacity: 0.8,
              fillColor: weight >= 0.8 ? '#dc2626' : weight >= 0.6 ? '#d97706' : '#0f766e' }}
          >
            <Tooltip>{label} · {Math.round(weight * 100)}/100</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
      {offline && (
        <div role="status" className="mt-2 text-sm">
          Map tiles unavailable.{' '}
          <button className="underline" onClick={() => { setOffline(false); setAttempt(n => n + 1); }}>
            Retry
          </button>
          <ul>{points.map(point => <li key={point.label}>{point.label} · {Math.round(point.weight * 100)}/100</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export function MapView({ compact = false }: { compact?: boolean }) {
  const { selectedCity } = useCity();
  const ordered = [...cities].sort((a, b) => Number(b === selectedCity) - Number(a === selectedCity));
  return (
    <section className="min-w-0 space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Crowd intensity</h2>
        <p className="text-sm text-gray-500">Sample locations · Larger circles indicate busier areas.</p>
      </header>
      <div className={compact ? 'grid gap-3 xl:grid-cols-3' : 'space-y-6'}>
        {ordered.map(city => (
          <Card key={city} className={`min-w-0 p-3 ${selectedCity === city ? 'ring-2 ring-primary' : ''}`}>
            <h3 className="mb-2 font-semibold">{city}</h3>
            <DistrictMap city={city} compact={compact} />
          </Card>
        ))}
      </div>
    </section>
  );
}
