const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "YourPasswordHere", 
  database: "sportshub"
});

db.connect(err => {
  if (err) {
    console.log("❌ ERROR:", err.message);
  } else {
    console.log("✅ MySQL Connected");
  }
});


// ================= REGISTER =================
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hashedPassword],
    (err) => {
      if (err) return res.send("User already exists");
      res.send("Registered successfully");
    }
  );
});


// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) return res.send("Server error");

      if (result.length === 0) return res.send("User not found");

      const match = await bcrypt.compare(password, result[0].password);

      if (match) res.send("Login successful");
      else res.send("Invalid password");
    }
  );
});


// ================= ADD CLUB =================
app.post("/add-club", (req, res) => {
  const { clubName, sport, players, captain, contact } = req.body;

  console.log("ADD CLUB:", clubName, sport); // 🔥 DEBUG

  if (!clubName || !sport) {
    return res.send("Missing data");
  }

  db.query(
    "INSERT INTO clubs (clubName, sport, players, captain, contact) VALUES (?, ?, ?, ?, ?)",
    [clubName, sport, players, captain, contact],
    (err) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.send("Error adding club");
      }

      console.log("✅ Club Added");
      res.send("Club registered successfully!");
    }
  );
});


// ================= GET CLUBS =================
app.get("/clubs/:sport", (req, res) => {
  const sport = req.params.sport;

  console.log("Fetching clubs for:", sport); // 🔥 DEBUG

  db.query(
    "SELECT * FROM clubs WHERE sport = ?",
    [sport],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json([]);
      }

      res.json(result);
    }
  );
});


// ================= JOIN CLUB =================
app.post("/join-club", (req, res) => {
  const { userEmail, clubName, sport } = req.body;

  console.log("JOIN REQUEST:", userEmail, clubName, sport); // 🔥 DEBUG

  if (!userEmail || !clubName || !sport) {
    return res.send("Missing data");
  }

  db.query(
    "INSERT INTO joined_clubs (userEmail, clubName, sport) VALUES (?, ?, ?)",
    [userEmail, clubName, sport],
    (err) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.send("Error joining club");
      }

      console.log("✅ Joined Club");
      res.send("Joined successfully");
    }
  );
});


// ================= MY CLUBS =================
app.get("/my-clubs/:email", (req, res) => {
  const email = req.params.email;

  console.log("Fetching My Clubs for:", email); // 🔥 DEBUG

  db.query(
    "SELECT * FROM joined_clubs WHERE userEmail = ?",
    [email],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json([]);
      }

      res.json(result);
    }
  );
});


// ================= LEAVE CLUB =================
app.post("/leave-club", (req, res) => {
  const { userEmail, clubName } = req.body;

  console.log("LEAVE REQUEST:", userEmail, clubName); // 🔥 DEBUG

  db.query(
    "DELETE FROM joined_clubs WHERE userEmail = ? AND clubName = ?",
    [userEmail, clubName],
    (err) => {
      if (err) {
        console.log(err);
        return res.send("Error leaving club");
      }

      res.send("Left club successfully");
    }
  );
});


// ================= START SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});