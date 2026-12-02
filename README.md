# Project Jeevan (जीवन)

A real-time disaster monitoring and emergency dispatch web interface built for Nepal. Project Jeevan combines an interactive full-screen dark map with a bilingual (English / Nepali) reporting system to help communities and responders track floods, landslides, earthquakes, and fires.

## Key Features

- **Full-Screen Spatial Map:** Interactive Leaflet map centered on Nepal with custom radar-style incident markers and instant pan-to-location focus.
- **Bilingual Interface (EN / NP):** One-click toggle between English and Nepali across the entire dashboard, safety guidelines, and incident reporting form.
- **Live Incident Reporting:** Citizens can submit emergency reports with disaster category, district, landmark details, browser GPS coordinates, and photo/video evidence previews.
- **Search & Category Filtering:** Filter active incidents by disaster type (`Flood`, `Landslide`, `Earthquake`, `Fire`) or search directly by district and place name.
- **Regional Risk Index & Safety Protocols:** District-level risk indicators alongside actionable survival checklists and Nepal emergency helpline numbers (`100`, `101`, `102`, `1149`).

## Tech Stack

- **Frontend:** React (Vite), CSS3 (Glassmorphic Spatial HUD)
- **Mapping:** Leaflet, React-Leaflet, OpenStreetMap

## Project Structure

```text
src/
├── components/
│   ├── DisasterMap.jsx     # Interactive Leaflet map, custom pins, and fly-to camera controls
│   ├── DisasterMap.css     # Map dark theme filters, radar pin animations, and popup styles
│   └── ReportModal.jsx     # Bilingual incident submission modal with GPS and media preview
├── App.jsx                 # Main HUD layout, live search, category filters, and state management
├── App.css                 # Translucent glass panels, responsive grid, and modal styling
└── main.jsx                # Application entry point
