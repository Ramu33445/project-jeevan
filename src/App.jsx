import { useState } from "react";
import ReportModal from "./components/ReportModal";
import DisasterMap from "./components/DisasterMap";
import "./App.css";

const CONTENT = {
  en: {
    brand: "JEEVAN",
    subtitle: "Nepal Live Dispatch",
    searchPlaceholder: "Search district or place...",
    activeLabel: "Active",
    hidePanel: "Hide Panel",
    showPanel: "Show Feed",
    reportBtn: "+ Report Incident",
    feedTitle: "Active Incidents",
    riskTitle: "Regional Risk Index",
    guideTitle: "Safety Protocols",
    helpline: "Emergency Helplines: Police 100  |  Fire 101  |  Ambulance 102  |  Disaster Toll-Free 1149",
    filters: {
      all: "All",
      flood: "Flood",
      landslide: "Landslide",
      earthquake: "Earthquake",
      fire: "Fire"
    },
    status: {
      flood: "Flood",
      landslide: "Landslide",
      earthquake: "Earthquake",
      fire: "Fire"
    },
    floodHeading: "Flood Safety",
    floodTips: [
      "Move immediately to higher, stable ground.",
      "Keep IDs, medicine, flashlight, and charged phone together.",
      "Avoid crossing flowing water channels."
    ],
    landslideHeading: "Landslide Safety",
    landslideTips: [
      "Stay away from steep slopes and drainage paths.",
      "Watch for cracking sounds from trees or rocks.",
      "Relocate early during continuous overnight rainfall."
    ]
  },
  np: {
    brand: "जीवन",
    subtitle: "नेपाल आपतकालीन निगरानी",
    searchPlaceholder: "जिल्ला वा ठाउँ खोज्नुहोस्...",
    activeLabel: "सक्रिय",
    hidePanel: "प्यानल लुकाउनुहोस्",
    showPanel: "सूचना हेर्नुहोस्",
    reportBtn: "+ घटना रिपोर्ट",
    feedTitle: "सक्रिय विपद् सूचना",
    riskTitle: "जिल्लागत जोखिम सूचक",
    guideTitle: "सुरक्षा विधिहरू",
    helpline: "आपतकालीन नम्बर: प्रहरी १००  |  दमकल १०१  |  एम्बुलेन्स १०२  |  विपद् व्यवस्थापन ११४९",
    filters: {
      all: "सबै",
      flood: "बाढी",
      landslide: "पहिरो",
      earthquake: "भूकम्प",
      fire: "आगलागी"
    },
    status: {
      flood: "बाढी",
      landslide: "पहिरो",
      earthquake: "भूकम्प",
      fire: "आगलागी"
    },
    floodHeading: "बाढी आउँदा",
    floodTips: [
      "तुरुन्तै अग्लो र सुरक्षित स्थानमा जानुहोस्।",
      "जरुरी कागजात, औषधि, टर्च र चार्ज्ड फोन साथमा राख्नुहोस्।",
      "बगिरहेको भेल तर्ने प्रयास नगर्नुहोस्।"
    ],
    landslideHeading: "पहिरोको जोखिम हुँदा",
    landslideTips: [
      "भिरालो जमिन र खोल्सा नजिक नबस्नुहोस्।",
      "ढुङ्गा खसेको वा रुख चर्किएको आवाजमा ध्यान दिनुहोस्।",
      "राति लगातार भारी वर्षा हुँदा सुरक्षित ठाउँमा सर्नुहोस्।"
    ]
  }
};

const INITIAL_REPORTS = [
  {
    id: 1,
    type: "landslide",
    name: "Hari Adhikari",
    district: "kaski",
    location: "Hemja",
    time: "12m ago",
    details: "Debris blocking one lane near highway bend. Local team notified."
  },
  {
    id: 2,
    type: "flood",
    name: "Sita Gurung",
    district: "chitwan",
    location: "Madi",
    time: "35m ago",
    details: "River water rising steadily near settlement area."
  }
];

function App() {
  const [lang, setLang] = useState("np");
  const [modalOpen, setModalOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [selectedReport, setSelectedReport] = useState(null);

  const t = CONTENT[lang];

  function addReport(item) {
    const entry = {
      id: Date.now(),
      type: item.type,
      name: item.name,
      district: item.district,
      location: item.location,
      coords: item.coords,
      media: item.media,
      time: "Just now",
      details: item.details
    };
    setReports([entry, ...reports]);
    setSelectedReport(entry);
  }

  const filteredReports = reports.filter((r) => {
    const matchesType = activeFilter === "all" || r.type === activeFilter;
    const matchesSearch =
      r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="app-shell">
      <section className="map-background-stage">
        <DisasterMap
          reports={filteredReports}
          language={lang}
          focusTarget={selectedReport}
        />
      </section>

      <div className="hud-overlay">
        <header className="topbar-hud glass-panel">
          <div className="topbar-left">
            <div className="brand-mark">
              <span className="status-pulse" />
              <span className="status-dot" />
            </div>
            <div className="brand-text">
              <h1>{t.brand}</h1>
              <span>{t.subtitle}</span>
            </div>
          </div>

          <div className="topbar-center">
            <input
              type="text"
              className="hud-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
            />

            <div className="filter-pills">
              {Object.entries(t.filters).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={activeFilter === key ? "active" : ""}
                  onClick={() => setActiveFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="topbar-right">
            <span className="live-count-pill">
              {filteredReports.length} {t.activeLabel}
            </span>
            <button
              type="button"
              className="lang-btn"
              onClick={() => setPanelOpen(!panelOpen)}
            >
              {panelOpen ? t.hidePanel : t.showPanel}
            </button>
            <button
              type="button"
              className="lang-btn"
              onClick={() => setLang(lang === "en" ? "np" : "en")}
            >
              {lang === "en" ? "नेपाली" : "EN"}
            </button>
            <button
              type="button"
              className="report-btn"
              onClick={() => setModalOpen(true)}
            >
              {t.reportBtn}
            </button>
          </div>
        </header>

        {panelOpen && (
          <main className="hud-grid">
            <aside className="sidebar-scroll">
              <section className="glass-panel card-block">
                <h2 className="panel-heading">{t.feedTitle}</h2>
                <div className="feed-stack">
                  {filteredReports.map((item) => (
                    <article
                      key={item.id}
                      className={`feed-card ${item.type} ${
                        selectedReport?.id === item.id ? "selected" : ""
                      }`}
                      onClick={() => setSelectedReport(item)}
                    >
                      <div className="card-top">
                        <span className="incident-badge">{t.status[item.type]}</span>
                        <span className="timestamp">{item.time}</span>
                      </div>
                      <h3>
                        {item.location}, {item.district.toUpperCase()}
                      </h3>
                      <p>{item.details}</p>
                      {item.media && (
                        <div className="card-media">
                          {item.media.isVideo ? (
                            <video src={item.media.url} />
                          ) : (
                            <img src={item.media.url} alt={item.location} />
                          )}
                        </div>
                      )}
                      <span className="reporter-signature">{item.name}</span>
                    </article>
                  ))}
                </div>
              </section>

              <section className="glass-panel card-block">
                <h2 className="panel-heading">{t.riskTitle}</h2>
                <div className="risk-stack">
                  <div className="risk-item">
                    <span>Kaski</span>
                    <div className="meter-track">
                      <div className="meter-fill high" style={{ width: "82%" }} />
                    </div>
                    <strong className="risk-percent high">82%</strong>
                  </div>
                  <div className="risk-item">
                    <span>Chitwan</span>
                    <div className="meter-track">
                      <div className="meter-fill med" style={{ width: "56%" }} />
                    </div>
                    <strong className="risk-percent med">56%</strong>
                  </div>
                </div>
              </section>

              <section className="glass-panel card-block">
                <h2 className="panel-heading">{t.guideTitle}</h2>
                <div className="guideline-item">
                  <h4>{t.floodHeading}</h4>
                  <ul>
                    {t.floodTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
                <div className="guideline-item">
                  <h4>{t.landslideHeading}</h4>
                  <ul>
                    {t.landslideTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </section>
            </aside>
          </main>
        )}

        <footer className="hud-footer glass-panel">
          <span>{t.helpline}</span>
        </footer>
      </div>

      <ReportModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={addReport}
        defaultLang={lang}
      />
    </div>
  );
}

export default App;