import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./DisasterMap.css";

const DISTRICT_COORDS = {
  kaski: [28.2096, 83.9856],
  chitwan: [27.5291, 84.3542],
  kathmandu: [27.7172, 85.324],
  gorkha: [28.0, 84.6333]
};

const TYPE_COLORS = {
  flood: "#3b82f6",
  landslide: "#e11d48",
  earthquake: "#f59e0b",
  fire: "#f97316"
};

const LABELS = {
  en: {
    flood: "Flood Warning",
    landslide: "Landslide",
    earthquake: "Earthquake",
    fire: "Active Fire",
    online: "LIVE MONITORING ACTIVE"
  },
  np: {
    flood: "बाढीको जोखिम",
    landslide: "पहिरो",
    earthquake: "भूकम्प",
    fire: "आगलागी",
    online: "प्रत्यक्ष निगरानी जारी"
  }
};

function makePin(color) {
  return L.divIcon({
    className: "jeevan-pin-wrap",
    html: `<div class="jeevan-pin" style="background:${color}"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
}

function PanToTarget({ targetCoords }) {
  const map = useMap();

  useEffect(() => {
    if (targetCoords) {
      map.setView(targetCoords, 11, { animate: true, duration: 1.5 });
    }
  }, [targetCoords, map]);

  return null;
}

function DisasterMap({ reports = [], language = "np", focusTarget = null }) {
  const t = LABELS[language];

  // Distribute multiple pins close to each other with a tiny natural offset
  const processedReports = reports.map((item, idx) => {
    const base = DISTRICT_COORDS[item.district] || [28.3, 84.2];
    const offset = idx * 0.012;
    return {
      ...item,
      coords: [base[0] + offset, base[1] + offset]
    };
  });

  const matchedTarget = focusTarget
    ? processedReports.find((r) => r.id === focusTarget.id)
    : null;

  return (
    <div className="map-wrapper">
      <div className="map-control-subhud">
        <div className="map-pill-badge">{t.online}</div>
        <div className="map-pill-badge">
          {processedReports.length} Active incidents
        </div>
      </div>

      <MapContainer
        center={[28.25, 84.25]}
        zoom={7.5}
        minZoom={6}
        maxZoom={14}
        zoomControl={false} // clean float overlaps, zoom handles automatically
        scrollWheelZoom={true}
        className="leaflet-box"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {processedReports.map((item) => (
          <Marker
            key={item.id}
            position={item.coords}
            icon={makePin(TYPE_COLORS[item.type] || "#f59e0b")}
          >
            <Popup>
              <div className="pin-popup">
                <strong>
                  {item.location}, {item.district.toUpperCase()}
                </strong>
                <span className={`pin-type ${item.type}`}>{t[item.type]}</span>
                <p>{item.details}</p>
                <small>
                  {item.name} · {item.time}
                </small>
              </div>
            </Popup>
          </Marker>
        ))}

        <PanToTarget targetCoords={matchedTarget ? matchedTarget.coords : null} />
      </MapContainer>
    </div>
  );
}

export default DisasterMap;