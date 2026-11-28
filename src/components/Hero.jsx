
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Activity,
  Radio,
  MapPin,
  ArrowUpRight,
  Mountain,
} from "lucide-react";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <span className="hero-tag">
          <span className="status-dot"></span>
          NEPAL DISASTER INTELLIGENCE PLATFORM
        </span>

        <h1>
          Predict.
          <br />
          Prepare.
          <span> Protect.</span>
        </h1>

        <p>
          Building a safer Nepal through disaster awareness,
          intelligent monitoring, weather insights and
          community-driven preparedness.
        </p>

        <div className="hero-buttons">
          <a href="#dashboard" className="primary-btn">
            Explore Dashboard
            <ArrowUpRight size={18} />
          </a>

          <a href="#guidelines" className="secondary-btn">
            <ShieldCheck size={17} />
            Safety Guidelines
          </a>
        </div>

        <div className="hero-bottom-info">
          <div>
            <ShieldCheck size={17} />
            <span>Community Protection</span>
          </div>

          <div>
            <Activity size={17} />
            <span>Intelligent Monitoring</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="visual-glow"></div>

        <div className="intel-card">
          <div className="intel-header">
            <div className="intel-brand">
              <Radio size={17} />
              <span>JEEVAN / INTELLIGENCE</span>
            </div>

            <span className="intel-version">V 1.0</span>
          </div>

          <div className="intel-map">
            <div className="map-grid"></div>

            <div className="map-rings">
              <div className="ring ring-one"></div>
              <div className="ring ring-two"></div>
              <div className="ring ring-three"></div>
            </div>

            <div className="map-center">
              <Mountain size={48} />
              <span>NEPAL</span>
            </div>

            <div className="map-point point-one">
              <span></span>
              <small>POKHARA</small>
            </div>

            <div className="map-point point-two">
              <span></span>
              <small>KATHMANDU</small>
            </div>

            <div className="map-point point-three">
              <span></span>
              <small>CHITWAN</small>
            </div>

            <div className="map-coordinates">
              28.3949° N / 84.1240° E
            </div>
          </div>

          <div className="intel-footer">
            <div className="intel-footer-item">
              <span className="footer-label">PLATFORM STATUS</span>
              <div className="footer-value">
                <span className="status-dot"></span>
                SYSTEM READY
              </div>
            </div>

            <div className="intel-footer-item">
              <span className="footer-label">COVERAGE</span>
              <div className="footer-value">
                <MapPin size={14} />
                NEPAL
              </div>
            </div>
          </div>

          <div className="intel-disclaimer">
            INTERFACE PREVIEW · NOT LIVE DISASTER DATA
          </div>
        </div>

        <motion.div
          className="floating-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShieldCheck size={20} />
          <div>
            <strong>PREPARE TODAY</strong>
            <span>Protect Tomorrow</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="hero-scroll">
        SCROLL TO EXPLORE
        <span></span>
      </div>
    </section>
  );
}

export default Hero;
