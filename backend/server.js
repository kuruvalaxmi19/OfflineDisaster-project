const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Database connection
const db = new sqlite3.Database(path.join(__dirname, "disaster.db"), (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database");
    db.run(
      `CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        location TEXT,
        help_type TEXT,
        contact TEXT
      )`
    );
    db.run(
      `CREATE TABLE IF NOT EXISTS disasters (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        location TEXT,
        details TEXT
      )`
    );
  }
});

// API: Submit a new request
app.post("/api/submit", (req, res) => {
  const { name, location, help_type, contact } = req.body;

  if (!name || !location || !help_type || !contact) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = `INSERT INTO requests (name, location, help_type, contact) VALUES (?, ?, ?, ?)`;
  db.run(query, [name, location, help_type, contact], function (err) {
    if (err) {
      console.error("Insert error:", err.message);
      res.status(500).json({ error: "Failed to insert request" });
    } else {
      res.json({ success: true, id: this.lastID });
    }
  });
});

// API: Get all requests
app.get("/api/requests", (req, res) => {
  db.all("SELECT * FROM requests", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API: Get all disasters
app.get("/api/disasters", (req, res) => {
  db.all("SELECT * FROM disasters", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API: Create a new disaster report
app.post("/api/disasters", (req, res) => {
  const { name, location, details } = req.body;

  if (!name || !location || !details) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = `INSERT INTO disasters (name, location, details) VALUES (?, ?, ?)`;
  db.run(query, [name, location, details], function (err) {
    if (err) {
      console.error("Insert error:", err.message);
      res.status(500).json({ error: "Failed to insert disaster report" });
    } else {
      res.json({ success: true, id: this.lastID });
    }
  });
});

// API: Get all requests (alias for /api/requests)
app.get("/requests", (req, res) => {
  db.all("SELECT * FROM requests", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
