const db = require("../config/db");

// Add donation
exports.addDonation = async (req, res) => {
  const { user_id, amount, cause, message } = req.body;

  try {
    await db.query(
      "INSERT INTO donations (user_id, amount, cause, message) VALUES (?, ?, ?, ?)",
      [user_id, amount, cause, message]
    );

    res.json({ message: "Donation successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all donations
exports.getDonations = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM donations");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};