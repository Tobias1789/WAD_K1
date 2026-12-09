const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
const PORT = 3000;
const SECRET = "jwt_key";

app.use(cors({ origin: "http://localhost:8080", credentials: true }));
app.use(express.json());
app.use(cookieParser());

// SIGNUP
app.post("/auth/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existing = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    //add user to the database
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id",
      [email, hashedPassword]
    );

    // Create JWT
    const userId = result.rows[0].id;
    const token = jwt.sign({ id: userId }, SECRET, { expiresIn: "1h" });

    res
      .cookie("jwt", token, { httpOnly: true, maxAge: 3600000 })
      .status(201)
      .json({ user_id: userId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "User is not registered" });
    }

    const validPassword = await bcrypt.compare(password, result.rows[0].password);
    if (!validPassword) {
      return res.status(401).json({ error: "Incorrect password" });
    }

    const token = jwt.sign({ id: result.rows[0].id }, SECRET, { expiresIn: "1h" });
    res
      .cookie("jwt", token, { httpOnly: true, maxAge: 3600000 })
      .status(200)
      .json({ user_id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
app.get("/auth/logout", (req, res) => {
  res.clearCookie("jwt").json({ message: "Logged out" });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});