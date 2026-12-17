import React from "react";
import "../styles/Dashboard.css";
function Dashboard({
  registeredCount = 0,
  activityLogs = [],
  unknownLogs = [],
  activeCameras = 1,
  onNavigate,
}) {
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

  const authorizedCount = activityLogs.filter(
    (log) => (log.status || "").toUpperCase() === "AUTHORIZED"
  ).length;

  const latestUnknown = unknownLogs[0] || null;
  const recentLogs = activityLogs.slice(0, 6);

  return (
    <div className="dashboard-page">
      {/* Header Row */}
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
            onClick={() => onNavigate && onNavigate("students")}
          >
            + Register Student
          </button>
          <button
            className="btn-outline"
            onClick={() => window.print()}
          >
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

      {/* 4 Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card accent-blue">
          <div className="stat-icon-box icon-blue">👥</div>
          <div className="stat-body">
            <div className="stat-label">TOTAL REGISTERED</div>
            <div className="stat-value-row">
              <span className="stat-number">{registeredCount}</span>
              <span className="stat-unit">Students Registered</span>
            </div>
            <span className="stat-badge badge-blue">PostgreSQL DB Active</span>
            <div className="stat-meta">{registeredCount} Face Descriptors · Sync: OK</div>
          </div>
        </div>

        <div className="stat-card accent-green">
          <div className="stat-icon-box icon-green">↪</div>
          <div className="stat-body">
            <div className="stat-label">TODAY'S ENTRIES</div>
            <div className="stat-value-row">
              <span className="stat-number">{authorizedCount}</span>
              <span className="stat-unit">Authorized Check-ins</span>
            </div>
            <span className="stat-badge badge-green">
              ✓ {authorizedCount} Authorized Today
            </span>
            <div className="stat-meta">Gate 01 · Main Entrance</div>
          </div>
        </div>

        <div className="stat-card accent-amber">
          <div className="stat-icon-box icon-amber">⚠</div>
          <div className="stat-body">
            <div className="stat-label">UNKNOWN PERSONS</div>
            <div className="stat-value-row">
              <span className="stat-number">{unknownLogs.length}</span>
              <span className="stat-unit">Unregistered Detected</span>
            </div>
            <span className="stat-badge badge-amber">
              {unknownLogs.length > 0 ? "Needs Verification" : "All Clear"}
            </span>
            <div className="stat-meta">
              {latestUnknown?.location || "Main Entrance · Waiting"}
            </div>
          </div>
        </div>

        <div className="stat-card accent-sky">
          <div className="stat-icon-box icon-sky">📹</div>
          <div className="stat-body">
            <div className="stat-label">ACTIVE CAMERAS</div>
            <div className="stat-value-row">
              <span className="stat-number">{activeCameras} / 1</span>
              <span className="stat-unit">Camera Stream Online</span>
            </div>
            <span className="stat-badge badge-sky">
              {activeCameras > 0 ? "RTSP Live · 1080P" : "Offline"}
            </span>
            <div className="stat-meta">Main Entrance (Cam 01)</div>
          </div>
        </div>
      </div>

      {/* Middle Row: Live Camera Preview + Security Alert */}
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
                onClick={() => onNavigate && onNavigate("monitoring")}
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
          </div>

          {latestUnknown ? (
            <div className="alert-content">
              <div className="alert-avatar">!</div>
              <div className="alert-details">
                <div className="alert-title">
                  <span className="dot-red" /> Unknown Face Flagged
                </div>
                <div className="alert-meta">
                  Detected: {latestUnknown.time || "Just now"} ·{" "}
                  {latestUnknown.location || "Cam 01 (Main Entrance)"}
                  {latestUnknown.similarity != null
                    ? ` · Cosine Similarity: ${latestUnknown.similarity}`
                    : ""}
                </div>
                <p className="alert-desc">
                  Face does not match any of the {registeredCount} registered students.
                </p>
                <div className="alert-actions">
                  <button className="btn-outline btn-sm">Dismiss</button>
                  <button
                    className="btn-primary-blue btn-sm"
                    onClick={() => onNavigate && onNavigate("alerts")}
                  >
                    Flag Alert / Notify Guard
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="alert-empty">
              No unknown persons flagged right now. Campus entrances are clear.
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Recent Entry Log + System Status */}
      <div className="bottom-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h3>Recent Attendance & Entry Log</h3>
            <button
              className="link-btn"
              onClick={() => onNavigate && onNavigate("logs")}
            >
              View All {activityLogs.length} Entry Logs →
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
                  <th>Similarity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLogs.length > 0 ? (
                  recentLogs.map((log, idx) => {
                    const isAuth =
                      (log.status || "").toUpperCase() === "AUTHORIZED";
                    return (
                      <tr key={log.id || idx}>
                        <td className="fw-600">{log.name || "Unknown Person"}</td>
                        <td>{log.rollNumber || log.roll || "Unregistered"}</td>
                        <td>{log.time || "--"}</td>
                        <td>{log.location || "Main Gate"}</td>
                        <td>
                          {log.similarity != null ? `${log.similarity}%` : "--"}
                        </td>
                        <td>
                          <span
                            className={`status-pill ${
                              isAuth ? "pill-authorized" : "pill-unknown"
                            }`}
                          >
                            {isAuth ? "✓ AUTHORIZED" : "⚠ UNKNOWN"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="table-empty">
                      No entry logs recorded yet. Once Live Monitoring detects faces, logs will appear here.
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
              <span className="dot-blue" /> Registered Students: {registeredCount} Active Records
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