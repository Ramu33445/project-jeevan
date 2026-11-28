
import { motion } from "framer-motion";
import {
  Activity,
  Waves,
  Mountain,
  Radio,
  MapPin,
  ArrowUpRight,
  Clock3,
  ShieldAlert,
} from "lucide-react";

import "./Dashboard.css";

const statistics = [
  {
    title: "Earthquake Monitoring",
    value: "ACTIVE",
    description: "Monitoring earthquake activity",
    icon: Activity,
    color: "orange",
  },
  {
    title: "Flood Monitoring",
    value: "READY",
    description: "River and water-level monitoring",
    icon: Waves,
    color: "blue",
  },
  {
    title: "Landslide Monitoring",
    value: "READY",
    description: "Slope and terrain risk monitoring",
    icon: Mountain,
    color: "purple",
  },
  {
    title: "Emergency Network",
    value: "ONLINE",
    description: "Platform interface status",
    icon: Radio,
    color: "green",
  },
];

const reports = [
  {
    location: "Pokhara, Gandaki",
    type: "Earthquake",
    status: "Demo report",
    time: "Sample entry",
    icon: Activity,
  },
  {
    location: "Chitwan, Bagmati",
    type: "Flood",
    status: "Demo report",
    time: "Sample entry",
    icon: Waves,
  },
  {
    location: "Sindhupalchok, Bagmati",
    type: "Landslide",
    status: "Demo report",
    time: "Sample entry",
    icon: Mountain,
  },
];

function Dashboard() {
  return (
    <section className="dashboard" id="dashboard">
      <div className="dashboard-container">

        <motion.div
          className="dashboard-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="section-tag">
              <Activity size={14} />
              01 / INTELLIGENCE CENTER
            </span>

            <h2>
              Disaster <span>Dashboard</span>
            </h2>

            <p>
              An overview of disaster monitoring and preparedness
              across Nepal.
            </p>
          </div>

          <div className="dashboard-status">
            <span></span>
            DEMO INTERFACE
          </div>
        </motion.div>

        <div className="dashboard-stats">
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className={`stat-card ${item.color}`}
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="stat-top">
                  <div className="stat-icon">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight size={17} className="stat-arrow" />
                </div>

                <h3>{item.value}</h3>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="dashboard-content">

          <motion.div
            className="monitor-panel"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="panel-heading">
              <div>
                <h3>Monitoring Overview</h3>
                <p>Disaster intelligence system</p>
              </div>

              <Activity size={20} />
            </div>

            <div className="monitor-placeholder">
              <div className="monitor-circle">
                <ShieldAlert size={42} />
              </div>

              <h4>Monitoring Interface</h4>

              <p>
                Real-time monitoring will be integrated
                with verified disaster data sources.
              </p>

              <span>DATA CONNECTION PENDING</span>
            </div>
          </motion.div>

          <motion.div
            className="reports-panel"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="panel-heading">
              <div>
                <h3>Recent Reports</h3>
                <p>Illustrative sample entries</p>
              </div>

              <Clock3 size={20} />
            </div>

            <div className="reports-list">
              {reports.map((report, index) => {
                const Icon = report.icon;

                return (
                  <div className="report-item" key={index}>
                    <div className="report-icon">
                      <Icon size={19} />
                    </div>

                    <div className="report-info">
                      <h4>{report.type}</h4>
                      <p>
                        <MapPin size={12} />
                        {report.location}
                      </p>
                    </div>

                    <div className="report-meta">
                      <span>{report.status}</span>
                      <small>{report.time}</small>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="reports-footer">
              SAMPLE DATA · NOT VERIFIED INCIDENTS
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Dashboard;
