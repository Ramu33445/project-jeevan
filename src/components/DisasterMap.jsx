
import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./DisasterMap.css";

import {
  MapPin,
  Activity,
  Waves,
  Mountain,
  Layers,
} from "lucide-react";

// Demonstration locations, not verified active incidents
const locations = [
  {
    id: 1,
    name: "Pokhara",
    district: "Kaski",
    type: "Earthquake",
    description: "Demonstration earthquake monitoring location.",
    coordinates: [28.2096, 83.9856],
  },
  {
    id: 2,
    name: "Kathmandu",
    district: "Kathmandu",
    type: "Flood",
    description: "Demonstration flood monitoring location.",
    coordinates: [27.7172, 85.324],
  },
  {
    id: 3,
    name: "Chitwan",
    district: "Chitwan",
    type: "Landslide",
    description: "Demonstration landslide monitoring location.",
    coordinates: [27.5291, 84.3542],
  },
];

const icons = {
  Earthquake: Activity,
  Flood: Waves,
  Landslide: Mountain,
};

const markerIcons = {
  Earthquake: "#f59e0b",
  Flood: "#38bdf8",
  Landslide: "#c084fc",
};

function createMarkerIcon(color) {
  return L.divIcon({
    className: "jeevan-marker-wrapper",
    html: `<div class="jeevan-marker" style="--marker-color:${color}">
      <span></span>
    </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

// Automatically move the map when a location is selected
function MapController({ selectedLocation }) {
  const map = useMap();

  useEffect(() => {
    if (selectedLocation) {
      map.flyTo(selectedLocation.coordinates, 9, {
        duration: 1.2,
      });
    }
  }, [selectedLocation, map]);

  return null;
}

function DisasterMap() {
  const [filter, setFilter] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState(null);

  const filteredLocations =
    filter === "All"
      ? locations
      : locations.filter((item) => item.type === filter);

  const filters = [
    { label: "All", icon: Layers },
    { label: "Earthquake", icon: Activity },
    { label: "Flood", icon: Waves },
    { label: "Landslide", icon: Mountain },
  ];

  return (
    <section className="disaster-map-section" id="map">
      <div className="map-container">

        <div className="map-heading">
          <div>
            <span className="map-section-tag">
              <MapPin size={14} />
              02 / GEOSPATIAL INTELLIGENCE
            </span>

            <h2>
              Nepal Disaster <span>Map</span>
            </h2>

            <p>
              Explore geographical monitoring locations
              across Nepal.
            </p>
          </div>

          <div className="map-status">
            <span></span>
            DEMONSTRATION MODE
          </div>
        </div>

        <div className="map-toolbar">
          <div className="map-filters">
            {filters.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  className={
                    filter === item.label ? "active" : ""
                  }
                  onClick={() => {
                    setFilter(item.label);
                    setSelectedLocation(null);
                  }}
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <span className="location-count">
            {filteredLocations.length} LOCATIONS
          </span>
        </div>

        <div className="jeevan-map">
          <MapContainer
            center={[28.3, 84.2]}
            zoom={7}
            minZoom={6}
            maxZoom={15}
            scrollWheelZoom={true}
          >
            {/* OpenStreetMap - No API key required */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredLocations.map((location) => (
              <Marker
                key={location.id}
                position={location.coordinates}
                icon={createMarkerIcon(
                  markerIcons[location.type]
                )}
                eventHandlers={{
                  click: () => setSelectedLocation(location),
                }}
              >
                <Popup>
                  <div className="jeevan-popup">
                    <strong>{location.name}</strong>
                    <span>{location.district} District</span>
                    <p>{location.description}</p>
                    <small>
                      {location.type} · DEMO LOCATION
                    </small>
                  </div>
                </Popup>
              </Marker>
            ))}

            <MapController selectedLocation={selectedLocation} />
          </MapContainer>
        </div>

        <div className="map-legend">
          {Object.entries(markerIcons).map(([type, color]) => {
            const Icon = icons[type];

            return (
              <div key={type}>
                <span style={{ background: color }}></span>
                <Icon size={15} />
                {type}
              </div>
            );
          })}
        </div>

        <p className="map-disclaimer">
          DEMONSTRATION LOCATIONS ONLY · NOT VERIFIED ACTIVE DISASTER INCIDENTS
        </p>

      </div>
    </section>
  );
}

export default DisasterMap;
