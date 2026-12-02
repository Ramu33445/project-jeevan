import { useState } from "react";

const LABELS = {
  en: {
    title: "Report an Incident",
    subtitle: "Share accurate location details for local response.",
    name: "Your Name",
    phone: "Phone Number",
    type: "Incident Type",
    district: "District",
    location: "Ward / Landmark",
    details: "Situation Details",
    submit: "Submit Report",
    cancel: "Cancel",
    types: {
      flood: "Flood",
      landslide: "Landslide",
      earthquake: "Earthquake",
      fire: "Fire"
    },
    districts: {
      kaski: "Kaski",
      chitwan: "Chitwan",
      kathmandu: "Kathmandu",
      gorkha: "Gorkha"
    }
  },
  np: {
    title: "घटना रिपोर्ट गर्नुहोस्",
    subtitle: "उद्धार तथा सतर्कताका लागि सही विवरण भर्नुहोस्।",
    name: "तपाईंको नाम",
    phone: "सम्पर्क नम्बर",
    type: "विपद्को प्रकार",
    district: "जिल्ला",
    location: "वडा नं / नजिकको ठाउँ",
    details: "अवस्थाको विवरण",
    submit: "रिपोर्ट पठाउनुहोस्",
    cancel: "रद्द गर्नुहोस्",
    types: {
      flood: "बाढी",
      landslide: "पहिरो",
      earthquake: "भूकम्प",
      fire: "आगलागी"
    },
    districts: {
      kaski: "कास्की",
      chitwan: "चितवन",
      kathmandu: "काठमाडौं",
      gorkha: "गोरखा"
    }
  }
};

function ReportModal({ isOpen, onClose, onSubmit, defaultLang = "np" }) {
  const [lang, setLang] = useState(defaultLang);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "flood",
    district: "kaski",
    location: "",
    details: ""
  });

  if (!isOpen) return null;

  const t = LABELS[lang];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
    setForm({
      name: "",
      phone: "",
      type: "flood",
      district: "kaski",
      location: "",
      details: ""
    });
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>
          <button
            type="button"
            className="lang-switch-sm"
            onClick={() => setLang(lang === "en" ? "np" : "en")}
          >
            {lang === "en" ? "नेपाली" : "EN"}
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label>{t.name}</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Suman Gurung"
              />
            </div>
            <div className="field">
              <label>{t.phone}</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="98XXXXXXXX"
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>{t.type}</label>
              <select name="type" value={form.type} onChange={handleChange}>
                {Object.entries(t.types).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>{t.district}</label>
              <select name="district" value={form.district} onChange={handleChange}>
                {Object.entries(t.districts).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label>{t.location}</label>
            <input
              type="text"
              name="location"
              required
              value={form.location}
              onChange={handleChange}
              placeholder="Ward 16, Lamachaur"
            />
          </div>

          <div className="field">
            <label>{t.details}</label>
            <textarea
              rows="3"
              name="details"
              required
              value={form.details}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="btn-primary">
              {t.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReportModal;