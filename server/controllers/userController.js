const db = require("../config/db");

// Register
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password]
    );

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "User already exists or DB error" });
  }
};

// Login
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=? AND password=?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user: rows[0]
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};