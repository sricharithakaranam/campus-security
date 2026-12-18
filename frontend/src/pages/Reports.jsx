import React, { useEffect, useMemo, useState } from "react";
import "../styles/Dashboard.css";

function Reports() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalEntries: 0,
    unknownPersons: 0,
    activeCameras: 0,
  });
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadReports() {
      try {
        setLoading(true);
        setError("");

        const [statsRes, logsRes] = await Promise.all([
          fetch("http://localhost:5000/stats"),
          fetch("http://localhost:5000/entry-logs"),
        ]);

        if (!active) return;

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }

        if (logsRes.ok) {
          const logsData = await logsRes.json();
          setLogs(Array.isArray(logsData) ? logsData : []);
        } else {
          setError("Could not load entry logs from backend.");
        }
      } catch (err) {
        if (active) {
          console.error("Reports fetch error:", err);
          setError("Backend connection failed.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadReports();
    return () => {
      active = false;
    };
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter((row) => {
      const eventType = (row.event_type || "").toLowerCase();
      if (filter === "AUTHORIZED" && eventType === "unknown") return false;
      if (filter === "UNKNOWN" && eventType !== "unknown") return false;

      if (selectedDate && row.entry_time) {
        const rowDate = new Date(row.entry_time).toISOString().slice(0, 10);
        if (rowDate !== selectedDate) return false;
      }

      return true;
    });
  }, [logs, filter, selectedDate]);

  const exportCsv = () => {
    const headers = [
      "ID",
      "Student Name",
      "Roll Number",
      "Department",
      "Event Type",
      "Camera",
      "Confidence",
      "Entry Time",
      "Review Status",
    ];

    const rows = filteredLogs.map((row) => [
      row.id ?? "",
      row.name || "Unknown Person",
      row.student_id || "Unregistered",
      row.department || "",
      row.event_type || "",
      row.camera_name || row.location || "",
      row.confidence ?? "",
      row.entry_time || "",
      row.review_status || "",
    ]);

    const csv = [headers, ...rows]
      .map((line) =>
        line.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `campus-guard-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-page">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Campus Security Reports</h1>
          <p className="dash-subtitle">
            Filter attendance and unknown-person logs, export CSV, or print for review.
          </p>
        </div>

        <div className="dash-header-actions">
          <button className="btn-primary-blue" onClick={exportCsv}>
            Export CSV
          </button>
          <button className="btn-outline" onClick={() => window.print()}>
            Print Report
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent-blue">
          <div className="stat-icon-box icon-blue">👥</div>
          <div className="stat-body">
            <div className="stat-label">REGISTERED STUDENTS</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.totalStudents}</span>
            </div>
            <span className="stat-badge badge-blue">PostgreSQL</span>
          </div>
        </div>

        <div className="stat-card accent-green">
          <div className="stat-icon-box icon-green">✓</div>
          <div className="stat-body">
            <div className="stat-label">TOTAL ENTRIES</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.totalEntries}</span>
            </div>
            <span className="stat-badge badge-green">All Logs</span>
          </div>
        </div>

        <div className="stat-card accent-amber">
          <div className="stat-icon-box icon-amber">⚠</div>
          <div className="stat-body">
            <div className="stat-label">UNKNOWN ALERTS</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.unknownPersons}</span>
            </div>
            <span className="stat-badge badge-amber">Needs Review</span>
          </div>
        </div>

        <div className="stat-card accent-sky">
          <div className="stat-icon-box icon-sky">📹</div>
          <div className="stat-body">
            <div className="stat-label">ACTIVE CAMERAS</div>
            <div className="stat-value-row">
              <span className="stat-number">{stats.activeCameras}</span>
            </div>
            <span className="stat-badge badge-sky">Configured</span>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h3>Filtered Report Rows ({filteredLogs.length})</h3>
          <div className="dash-header-actions">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="btn-outline"
            >
              <option value="ALL">All Events</option>
              <option value="AUTHORIZED">Authorized Only</option>
              <option value="UNKNOWN">Unknown Only</option>
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="btn-outline"
            />
          </div>
        </div>

        {loading && <p className="table-empty">Loading report data...</p>}
        {error && <p className="table-empty">{error}</p>}

        {!loading && !error && (
          <div className="table-wrap">
            <table className="entry-table">
              <thead>
                <tr>
                  <th>Student / Person</th>
                  <th>Roll Number</th>
                  <th>Camera</th>
                  <th>Confidence</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((row, idx) => {
                    const isUnknown =
                      (row.event_type || "").toLowerCase() === "unknown";
                    return (
                      <tr key={row.id || idx}>
                        <td className="fw-600">{row.name || "Unknown Person"}</td>
                        <td>{row.student_id || "Unregistered"}</td>
                        <td>{row.camera_name || row.location || "Main Gate"}</td>
                        <td>{row.confidence ?? "--"}</td>
                        <td>
                          {row.entry_time
                            ? new Date(row.entry_time).toLocaleString("en-IN")
                            : "--"}
                        </td>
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
                      No matching records for this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;