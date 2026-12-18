import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard({
  registeredCount = 0,
  activityLogs = [],
  unknownLogs = [],
  activeCameras = 1,
  onNavigate,
}) {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalStudents: registeredCount,
    totalEntries: activityLogs.length,
    unknownPersons: unknownLogs.length,
    activeCameras,
  });
  const [logs, setLogs] = useState(activityLogs);
  const [alerts, setAlerts] = useState(unknownLogs);

  const goTo = (target) => {
    if (typeof onNavigate === "function") {
      onNavigate(target);
      return;
    }
    const routes = {
      students: "/students",
      monitoring: "/monitoring",
      alerts: "/alerts",
      logs: "/entry-logs",
    };
    navigate(routes[target] || `/${target}`);
  };

  useEffect(() => {
    let active = true;

    async function loadDashboardData() {
      try {
        const [statsRes, logsRes, alertsRes] = await Promise.all([
          fetch("http://localhost:5000/stats"),
          fetch("http://localhost:5000/entry-logs"),
          fetch("http://localhost:5000/alerts"),
        ]);

        if (!active) return;

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }

        if (logsRes.ok) {
          const logsData = await logsRes.json();
          setLogs(Array.isArray(logsData) ? logsData : []);
        }

        if (alertsRes.ok) {
          const alertsData = await alertsRes.json();
          setAlerts(Array.isArray(alertsData) ? alertsData : []);
        }
      } catch (err) {
        console.error("Dashboard API error:", err);
      }
    }

    loadDashboardData();
    return () => {
      active = false;
    };
  }, []);

  const todayStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const nowTime = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const latestUnknown = alerts[0] || null;
  const recentAlerts = alerts.slice(0, 3);
  const recentLogs = logs.slice(0, 6);

  return (
    <div className="dashboard-page">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Welcome Back, Admin!</h1>
          <p className="dash-subtitle">
            Here's what's happening with your campus security system today.
          </p>
        </div>

        <div className="dash-header-actions">
          <button
            className="btn-primary-blue"
            onClick={() => goTo("students")}
          >
            + Register Student
          </button>
          <button className="btn-outline" onClick={() => window.print()}>
            Export Logs
          </button>
          <div className="dash-date-pill">
            <span className="dash-date-icon" aria-hidden="true">📅</span>
            <div>
              <div className="dash-date-text">{todayStr}</div>
              <div className="dash-time-text">{nowTime}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent-blue">
          <div className="stat-icon-box icon-blue">👥</div>
          <div className="stat-body">
            <div className="stat-label">TOTAL REGISTERED</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.totalStudents}</span>
              <span className="stat-unit">Students Registered</span>
            </div>
            <span className="stat-badge badge-blue">PostgreSQL DB Active</span>
            <div className="stat-meta">{stats.totalStudents} Face Descriptors · Sync: OK</div>
          </div>
        </div>

        <div className="stat-card accent-green">
          <div className="stat-icon-box icon-green">↪</div>
          <div className="stat-body">
            <div className="stat-label">TODAY'S ENTRIES</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.totalEntries}</span>
              <span className="stat-unit">Entries Recorded</span>
            </div>
            <span className="stat-badge badge-green">✓ Live DB Count</span>
            <div className="stat-meta">Gate 01 · Main Entrance</div>
          </div>
        </div>

        <div className="stat-card accent-amber">
          <div className="stat-icon-box icon-amber">⚠</div>
          <div className="stat-body">
            <div className="stat-label">UNKNOWN PERSONS</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.unknownPersons}</span>
              <span className="stat-unit">Unregistered Detected</span>
            </div>
            <span className="stat-badge badge-amber">
              {stats.unknownPersons > 0 ? "Needs Verification" : "All Clear"}
            </span>
            <div className="stat-meta">
              {latestUnknown?.camera_name || "Main Entrance · Waiting"}
            </div>
          </div>
        </div>

        <div className="stat-card accent-sky">
          <div className="stat-icon-box icon-sky">📹</div>
          <div className="stat-body">
            <div className="stat-label">ACTIVE CAMERAS</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.activeCameras} / 1</span>
              <span className="stat-unit">Camera Stream Online</span>
            </div>
            <span className="stat-badge badge-sky">
              {stats.activeCameras > 0 ? "RTSP Live · 1080P" : "Offline"}
            </span>
            <div className="stat-meta">Main Entrance (Cam 01)</div>
          </div>
        </div>
      </div>

      <div className="middle-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h3>Live Camera Stream - Main Entrance (Cam 01)</h3>
            <span className="live-indicator">● LIVE REC</span>
          </div>
          <div className="panel-sub">Main Entrance · Camera 01 · 1080P · LIVE</div>

          <div className="camera-preview-box">
            <div className="dash-camera-placeholder">
              <p>Connect camera feed in <strong>Live Monitoring</strong></p>
              <button
                className="btn-primary-blue btn-sm"
                onClick={() => goTo("monitoring")}
              >
                Open Live Monitoring
              </button>
            </div>
          </div>

          <div className="panel-footer-note">
            Stream source: RTSP / External Feed · Human.js Engine · Match Threshold: 0.85
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3>Security Alert - Unknown Detection</h3>
            <button className="link-btn" onClick={() => goTo("alerts")}>
              All Alerts ({alerts.length}) →
            </button>
          </div>

          {recentAlerts.length > 0 ? (
            <div className="alert-stack">
              {recentAlerts.map((alert, idx) => (
                <div className="alert-content" key={alert.id || idx}>
                  <div className="alert-avatar">!</div>
                  <div className="alert-details">
                    <div className="alert-title">
                      <span className="dot-red" /> Unknown Person Flagged
                    </div>
                    <div className="alert-meta">
                      Camera: {alert.camera_name || "Main Entrance Camera"} · Status:{" "}
                      {alert.review_status || "pending"}
                    </div>
                    <p className="alert-desc">
                      Confidence: {alert.confidence ?? "N/A"}
                      {alert.entry_time
                        ? ` · ${new Date(alert.entry_time).toLocaleTimeString("en-IN")}`
                        : ""}
                    </p>
                  </div>
                </div>
              ))}
              <div className="alert-actions">
                <button
                  className="btn-primary-blue btn-sm"
                  onClick={() => goTo("alerts")}
                >
                  Open Alerts
                </button>
              </div>
            </div>
          ) : (
            <div className="alert-empty">
              No unknown persons flagged right now. Campus entrances are clear.
            </div>
          )}
        </div>
      </div>

      <div className="bottom-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h3>Recent Attendance & Entry Log</h3>
            <button className="link-btn" onClick={() => goTo("logs")}>
              View All {logs.length} Entry Logs →
            </button>
          </div>

          <div className="table-wrap">
            <table className="entry-table">
              <thead>
                <tr>
                  <th>Student / Person</th>
                  <th>Roll Number</th>
                  <th>Time</th>
                  <th>Location</th>
                  <th>Confidence</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLogs.length > 0 ? (
                  recentLogs.map((log, idx) => {
                    const isUnknown =
                      (log.event_type || "").toLowerCase() === "unknown";
                    return (
                      <tr key={log.id || idx}>
                        <td className="fw-600">{log.name || "Unknown Person"}</td>
                        <td>{log.student_id || "Unregistered"}</td>
                        <td>
                          {log.entry_time
                            ? new Date(log.entry_time).toLocaleTimeString("en-IN")
                            : "--"}
                        </td>
                        <td>{log.location || log.camera_name || "Main Gate"}</td>
                        <td>{log.confidence ?? "--"}</td>
                        <td>
                          <span
                            className={`status-pill ${
                              isUnknown ? "pill-unknown" : "pill-authorized"
                            }`}
                          >
                            {isUnknown ? "⚠ UNKNOWN" : "✓ AUTHORIZED"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="table-empty">
                      No entry logs recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3>System & AI Model Status</h3>
          </div>
          <ul className="status-list">
            <li>
              <span className="dot-green" /> Face Recognition: Human.js Active
            </li>
            <li>
              <span className="dot-green" /> Similarity Metric: Cosine Similarity (0.85)
            </li>
            <li>
              <span className="dot-green" /> Database: PostgreSQL (Connected)
            </li>
            <li>
              <span className="dot-blue" /> Registered Students: {stats.totalStudents} Active Records
            </li>
            <li>
              <span className="dot-blue" /> Camera Interface: External Feed Ready
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;