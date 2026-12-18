import { useCallback, useEffect, useRef, useState } from "react";
import "../styles/Monitoring.css";

// Service URLs
const AI_URL = "http://127.0.0.1:8000";
const API_URL = "http://localhost:5000";

const CAMERA_ID = 1;
const COOLDOWN_MS = 30000;
const SCAN_INTERVAL = 3000;

// Safely read JSON responses
async function readResponse(response) {
  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(
        `Server returned an invalid response (HTTP ${response.status}).`,
      );
    }
  }

  if (!response.ok) {
    throw new Error(
      data.detail ||
        data.error ||
        data.message ||
        `Request failed (HTTP ${response.status}).`,
    );
  }

  return data;
}

function Monitoring() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);
  const lastLoggedRef = useRef(new Map());
  const busyRef = useRef(false);
  const monitoringRef = useRef(false);

  const [cameraStarted, setCameraStarted] = useState(false);
  const [continuousMonitoring, setContinuousMonitoring] = useState(false);

  const [results, setResults] = useState([]);
  const [knownCount, setKnownCount] = useState(0);
  const [unknownCount, setUnknownCount] = useState(0);

  const [recognizing, setRecognizing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Start camera
  const startCamera = async () => {
    try {
      setError("");
      setMessage("");

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          "Camera access is unavailable. Use localhost or HTTPS.",
        );
      }

      if (streamRef.current) {
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;

      const video = videoRef.current;

      if (!video) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        throw new Error("Camera preview could not be initialized.");
      }

      video.srcObject = stream;
      await video.play();

      setCameraStarted(true);
      setMessage("Camera started successfully.");
    } catch (err) {
      console.error("Camera error:", err);
      setError(err.message || "Unable to access camera.");
    }
  };

  // Stop continuous monitoring
  const stopContinuousMonitoring = () => {
    monitoringRef.current = false;
    setContinuousMonitoring(false);
    setMessage("Continuous monitoring stopped.");
  };

  // Stop camera
  const stopCamera = () => {
    monitoringRef.current = false;
    setContinuousMonitoring(false);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraStarted(false);
    setMessage("Camera stopped.");
  };

  // Start continuous monitoring
  const startContinuousMonitoring = () => {
    if (!cameraStarted || !streamRef.current) {
      setError("Please start the camera first.");
      return;
    }

    setError("");
    monitoringRef.current = true;
    setContinuousMonitoring(true);
    setMessage("Continuous monitoring started.");
  };

  // Save entry event in PostgreSQL through Express
  const saveEntryEvent = useCallback(async (face, index) => {
    const isKnown =
      Boolean(face.recognized) && face.student?.database_id != null;

    const logKey = isKnown
      ? `student-${face.student.database_id}`
      : `unknown-${CAMERA_ID}-${index}`;

    const now = Date.now();
    const lastLogged = lastLoggedRef.current.get(logKey) || 0;

    // Prevent duplicate events during cooldown
    if (now - lastLogged < COOLDOWN_MS) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/entry-events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: isKnown ? face.student.database_id : null,
          camera_id: CAMERA_ID,
          event_type: isKnown ? "entry" : "unknown",
          confidence: face.confidence ?? null,
          review_status: isKnown ? "approved" : "pending",
        }),
      });

      await readResponse(response);

      lastLoggedRef.current.set(logKey, Date.now());

      console.log(
        "Entry event saved:",
        isKnown ? face.student.name : "Unknown person",
      );
    } catch (err) {
      console.error("Entry event save failed:", err);
      setError(`Entry saving failed: ${err.message}`);
    }
  }, []);

  // Recognize faces from the current camera frame
  const recognizeFaces = useCallback(async () => {
    if (busyRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
      setError("Camera is not ready. Please wait.");
      return;
    }

    busyRef.current = true;
    setRecognizing(true);
    setError("");

    try {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Unable to capture camera frame.");
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const image = canvas.toDataURL("image/jpeg", 0.9);

      let aiResponse;

      try {
        const response = await fetch(`${AI_URL}/recognize`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ image }),
        });

        aiResponse = await readResponse(response);
      } catch (err) {
        throw new Error(
          `AI service connection failed. Check Uvicorn on port 8000. ${err.message}`,
        );
      }

      if (!Array.isArray(aiResponse.results)) {
        throw new Error("Unexpected AI response. Expected a results array.");
      }

      setResults(aiResponse.results);

      // Calculate live recognition counts
      const known = aiResponse.results.filter(
        (face) => face.recognized && face.student,
      ).length;

      const unknown = aiResponse.results.length - known;

      setKnownCount(known);
      setUnknownCount(unknown);

      setMessage(
        aiResponse.results.length === 0
          ? "No faces detected."
          : `Detected ${aiResponse.results.length} face(s).`,
      );

      // Save detected events
      for (const [index, face] of aiResponse.results.entries()) {
        await saveEntryEvent(face, index);
      }
    } catch (err) {
      console.error("Face recognition error:", err);
      setError(err.message || "Face recognition failed.");
    } finally {
      busyRef.current = false;
      setRecognizing(false);
    }
  }, [saveEntryEvent]);

  // Automatically scan every 3 seconds
  useEffect(() => {
    if (!continuousMonitoring) return;

    const interval = setInterval(() => {
      if (monitoringRef.current && !busyRef.current) {
        recognizeFaces();
      }
    }, SCAN_INTERVAL);

    return () => clearInterval(interval);
  }, [continuousMonitoring, recognizeFaces]);

  // Clean up camera when leaving the page
  useEffect(() => {
    return () => {
      monitoringRef.current = false;

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  return (
    <div className="monitoring-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2>Live Monitoring</h2>
          <p>Continuous AI face recognition and campus entry monitoring.</p>
        </div>

        <div className="monitor-status">
          <span className="status-dot" />
          {continuousMonitoring
            ? "Continuous Monitoring"
            : cameraStarted
              ? "Camera Ready"
              : "System Online"}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="monitor-error" role="alert">
          {error}
        </div>
      )}

      {/* Message */}
      {message && (
        <p className="monitor-message" role="status">
          {message}
        </p>
      )}

      {/* Live Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <div className="camera-panel">
          <h3>{knownCount}</h3>
          <p>Recognized Faces</p>
        </div>

        <div className="camera-panel">
          <h3>{unknownCount}</h3>
          <p>Unknown Faces - Review</p>
        </div>

        <div className="camera-panel">
          <h3>{continuousMonitoring ? "ACTIVE" : "STOPPED"}</h3>
          <p>Monitoring Status</p>
        </div>
      </div>

      <div className="monitor-grid">
        {/* Camera Panel */}
        <div className="camera-panel">
          <div className="panel-header">
            <div>
              <h3>Live Camera</h3>
              <span>Camera 01 • Main Entrance</span>
            </div>

            {cameraStarted && <span className="live-badge">● LIVE</span>}
          </div>

          <div className="live-camera">
            {!cameraStarted && (
              <div className="camera-placeholder">
                <div className="camera-icon">📷</div>
                <strong>Camera not started</strong>
                <span>Start camera to begin monitoring.</span>
              </div>
            )}

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="monitor-video"
            />

            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>

          {/* Camera Controls */}
          <div className="camera-actions">
            {!cameraStarted ? (
              <button
                type="button"
                className="start-camera-btn"
                onClick={startCamera}
              >
                Start Camera
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="recognize-btn"
                  onClick={recognizeFaces}
                  disabled={recognizing}
                >
                  {recognizing ? "Scanning..." : "Scan All Faces"}
                </button>

                {!continuousMonitoring ? (
                  <button
                    type="button"
                    className="start-camera-btn"
                    onClick={startContinuousMonitoring}
                  >
                    Start Monitoring
                  </button>
                ) : (
                  <button
                    type="button"
                    className="start-camera-btn"
                    onClick={stopContinuousMonitoring}
                  >
                    Stop Monitoring
                  </button>
                )}

                <button
                  type="button"
                  className="start-camera-btn"
                  onClick={stopCamera}
                >
                  Stop Camera
                </button>
              </>
            )}
          </div>
        </div>

        {/* Recognition Results */}
        <div className="recognition-panel">
          <div className="panel-header">
            <div>
              <h3>Recognition Results</h3>
              <span>{results.length} face result(s)</span>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="no-result">
              <div>🔍</div>
              <strong>No scan results yet</strong>
              <span>Start monitoring to detect faces automatically.</span>
            </div>
          ) : (
            <div className="multi-face-results">
              {results.map((face, index) => (
                <div
                  className="face-result-card"
                  key={`${face.student?.database_id ?? "unknown"}-${index}`}
                >
                  <div className="face-result-heading">
                    <span className="face-number">Face {index + 1}</span>

                    <span
                      className={
                        face.recognized && face.student
                          ? "authorized-badge"
                          : "review-badge"
                      }
                    >
                      {face.recognized && face.student
                        ? "Recognized"
                        : "Unknown / Needs Review"}
                    </span>
                  </div>

                  {face.recognized && face.student ? (
                    <>
                      <h3>{face.student.name}</h3>

                      <div className="student-details">
                        <div>
                          <span>Student ID</span>
                          <strong>{face.student.student_id ?? "-"}</strong>
                        </div>

                        <div>
                          <span>Department</span>
                          <strong>{face.student.department || "-"}</strong>
                        </div>

                        <div>
                          <span>Year</span>
                          <strong>{face.student.year ?? "-"}</strong>
                        </div>

                        <div>
                          <span>Similarity Score</span>
                          <strong>
                            {face.confidence != null
                              ? `${(face.confidence * 100).toFixed(1)}%`
                              : "-"}
                          </strong>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>Unknown Person</h3>

                      <p>
                        No sufficiently confident match was found among enrolled
                        students. Please review this result.
                      </p>

                      {face.confidence != null && (
                        <p>
                          Similarity Score: {(face.confidence * 100).toFixed(1)}
                          %
                        </p>
                      )}
                    </>
                  )}

                  {face.box && (
                    <p className="face-box-info">
                      Detected position: x={face.box[0]}, y={face.box[1]},
                      width={face.box[2]}, height={face.box[3]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Monitoring;
