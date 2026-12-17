const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("CampusGuard Backend Running");
});

// GET ALL STUDENTS
app.get("/students", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM students ORDER BY id DESC");

    res.json(result.rows);
  } catch (error) {
    console.error("Students error:", error);
    res.status(500).json({ error: "Unable to fetch students" });
  }
});

// GET ALERTS
app.get("/alerts", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        e.id,
        e.student_id,
        e.event_type,
        e.entry_time,
        c.camera_name
      FROM entry_events e
      LEFT JOIN cameras c ON e.camera_id = c.id
      ORDER BY e.entry_time DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Alerts error:", error);
    res.status(500).json({ error: "Unable to fetch alerts" });
  }
});

// ADD NEW STUDENT
app.post("/students", async (req, res) => {
  try {
    const { student_id, name, department, year } = req.body;

    if (!student_id || !name || !department || !year) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    const existing = await db.query(
      "SELECT * FROM students WHERE student_id = $1",
      [student_id],
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: "Student already exists",
      });
    }

    const result = await db.query(
      `INSERT INTO students (student_id, name, department, year)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [student_id, name, department, year],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Add student error:", error);
    res.status(500).json({ error: "Unable to add student" });
  }
});

// GET ENTRY LOGS
app.get("/entry-logs", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT *
      FROM entry_events
      ORDER BY entry_time DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Entry logs error:", error);
    res.status(500).json({ error: "Unable to fetch entry logs" });
  }
});

// ADD ENTRY EVENT
app.post("/entry-events", async (req, res) => {
  try {
    const { student_id, camera_id, event_type } = req.body;

    if (!event_type) {
      return res.status(400).json({
        error: "Event type is required",
      });
    }

    // Prevent duplicate events within 30 seconds
    const existing = await db.query(
      `SELECT * FROM entry_events
       WHERE student_id IS NOT DISTINCT FROM $1
       AND camera_id IS NOT DISTINCT FROM $2
       AND event_type = $3
       AND entry_time > NOW() - INTERVAL '30 seconds'
       LIMIT 1`,
      [student_id || null, camera_id || null, event_type],
    );

    if (existing.rows.length > 0) {
      return res.json({
        message: "Duplicate event ignored",
      });
    }

    const result = await db.query(
      `INSERT INTO entry_events (student_id, camera_id, event_type)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [student_id || null, camera_id || null, event_type],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Entry event error:", error);
    res.status(500).json({
      error: "Unable to save entry event",
    });
  }
});

// GET DASHBOARD STATS
app.get("/stats", async (req, res) => {
  try {
    const students = await db.query("SELECT COUNT(*) FROM students");

    const entries = await db.query(
      "SELECT COUNT(*) FROM entry_events WHERE LOWER(event_type) = 'entry'",
    );

    const unknown = await db.query(
      "SELECT COUNT(*) FROM entry_events WHERE LOWER(event_type) = 'unknown'",
    );

    const cameras = await db.query("SELECT COUNT(*) FROM cameras");

    res.json({
      totalStudents: Number(students.rows[0].count),
      totalEntries: Number(entries.rows[0].count),
      unknownPersons: Number(unknown.rows[0].count),
      activeCameras: Number(cameras.rows[0].count),
    });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ error: "Unable to fetch stats" });
  }
});

// CAMPUSGUARD CHATBOT API
app.post("/chat", async (req, res) => {
  try {
    const message = (req.body.message || "").toLowerCase().trim();

    if (!message) {
      return res.status(400).json({
        error: "Please enter a message",
      });
    }

    // Greetings
    if (/^(hi|hello|hey|good morning|good evening)[!. ]*$/.test(message)) {
      return res.json({
        reply:
          "Hello! I'm CampusGuard AI Assistant. You can ask me about registered students, today's entries, unknown persons and cameras.",
      });
    }

    // Help
    if (message.includes("help")) {
      return res.json({
        reply:
          "You can ask me: How many students are registered? How many entries today? How many unknown persons were detected? How many cameras are registered?",
      });
    }

    // Total registered students
    if (message.includes("student")) {
      const result = await db.query("SELECT COUNT(*) FROM students");

      return res.json({
        reply: `CampusGuard currently has ${result.rows[0].count} registered students.`,
      });
    }

    // Today's entries
    if (
      message.includes("today") ||
      message.includes("entry") ||
      message.includes("entries")
    ) {
      const result = await db.query(`
        SELECT COUNT(*)
        FROM entry_events
        WHERE LOWER(event_type) = 'entry'
        AND entry_time::date = CURRENT_DATE
      `);

      return res.json({
        reply: `There are ${result.rows[0].count} entries recorded today.`,
      });
    }

    // Unknown persons
    if (message.includes("unknown")) {
      const result = await db.query(`
        SELECT COUNT(*)
        FROM entry_events
        WHERE LOWER(event_type) = 'unknown'
      `);

      return res.json({
        reply: `${result.rows[0].count} unknown-person events have been recorded.`,
      });
    }

    // Registered cameras
    if (message.includes("camera")) {
      const result = await db.query("SELECT COUNT(*) FROM cameras");

      return res.json({
        reply: `${result.rows[0].count} cameras are registered in CampusGuard.`,
      });
    }

    return res.json({
      reply:
        "I'm still learning! Try asking about students, today's entries, unknown persons or cameras.",
    });
  } catch (error) {
    console.error("Chatbot error:", error);

    return res.status(500).json({
      error:
        "Unable to retrieve campus information. Please check the database connection.",
    });
  }
});

// START SERVER
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
