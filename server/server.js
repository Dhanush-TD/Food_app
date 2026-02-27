const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =====================
   MySQL Connection
===================== */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "abi123",
  database: "volunteer_db"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected");
  }
});

/* =====================
   AUTH APIs
===================== */
app.post("/api/signup", (req, res) => {
  const { name, email, password, role } = req.body;

  const sql = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

  db.query(sql, [name, email, password, role], (err) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).send({ message: "Email already exists" });
      }
      console.log(err);
      return res.status(500).send("Server error");
    }
    res.send({ message: "User registered successfully" });
  });
});

app.post("/api/login", (req, res) => {
  const { email, password, role } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=? AND role=?";

  db.query(sql, [email, password, role], (err, result) => {
    if (err) return res.status(500).send("Server error");

    if (result.length > 0) res.send(result[0]);
    else res.status(401).send({ message: "Invalid credentials" });
  });
});

/* =====================
   NEED FOOD
===================== */
app.post("/api/need-food", (req, res) => {
  const persons = parseInt(req.body.persons);
  const { area, trust_name, contact_number } = req.body;

  if (!persons || !area || !trust_name || !contact_number) {
    return res.status(400).send({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO need_food (persons, area, trust_name, contact_number)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [persons, area, trust_name, contact_number], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Database error");
    }
    res.send({ message: "Food request submitted" });
  });
});

app.get("/api/need-food", (req, res) => {
  db.query(
    "SELECT * FROM need_food ORDER BY created_at DESC",
    (err, result) => {
      if (err) return res.status(500).send("Server error");
      res.send(result);
    }
  );
});

/* =====================
   EXTRA FOOD
===================== */
app.post("/api/extra-food", (req, res) => {
  const {
    provider_name,
    area,
    quantity,
    food_type,
    food_names,
    expiry_time,
    contact_number
  } = req.body;

  const qty = parseInt(quantity);

  const foodNameString = Array.isArray(food_names)
    ? food_names.join(", ")
    : food_names;

  if (!provider_name || !area || !qty || !food_type || !expiry_time) {
    return res.status(400).send({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO extra_food
    (provider_name, area, quantity, food_type, food_name, expiry_time, contact_number)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      provider_name,
      area,
      qty,
      food_type,
      foodNameString,
      expiry_time,
      contact_number || null
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Database error");
      }
      res.send({ message: "Extra food added" });
    }
  );
});

app.get("/api/extra-food", (req, res) => {
  db.query(
    "SELECT * FROM extra_food ORDER BY created_at DESC",
    (err, result) => {
      if (err) return res.status(500).send("Server error");
      res.send(result);
    }
  );
});

/* =====================
   VOLUNTEERS
===================== */
app.post("/api/volunteer", (req, res) => {
  const { name, area, phone, age, gender } = req.body;

  const sql =
    "INSERT INTO volunteers (name,phone,age,gender,area) VALUES (?,?,?,?,?)";

  db.query(sql, [name, phone, age, gender, area], (err) => {
    if (err) return res.status(500).send("Database error");
    res.send({ message: "Volunteer added" });
  });
});

/* =====================
   AUTO MATCH (SMART)
   Area match + Quantity check
===================== */
app.get("/api/match-food", (req, res) => {
  const sql = `
    SELECT 
      nf.id AS need_id,
      nf.trust_name,
      nf.area,
      nf.persons,
      nf.contact_number,

      ef.id AS extra_id,
      ef.provider_name,
      ef.quantity,
      ef.food_name,
      ef.expiry_time,

      a.volunteer_name,
      IF(a.status IS NULL, 'Pending', a.status) AS status

    FROM need_food nf

    LEFT JOIN extra_food ef
      ON LOWER(TRIM(nf.area)) = LOWER(TRIM(ef.area))
      AND ef.quantity >= nf.persons

    LEFT JOIN assignments a
      ON nf.id = a.need_id
      AND ef.id = a.extra_id

    ORDER BY nf.created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log("Match Error:", err);
      return res.status(500).send("Server error");
    }

    res.send(result);
  });
});

/* =====================
   ASSIGN VOLUNTEER
===================== */
app.post("/api/assign", (req, res) => {
  const { need_id, extra_id, volunteer_name } = req.body;

  if (!need_id || !extra_id || !volunteer_name) {
    return res.status(400).send({ message: "Missing fields" });
  }

  // Prevent duplicate assignment
  const checkSql =
    "SELECT * FROM assignments WHERE need_id=? AND extra_id=?";

  db.query(checkSql, [need_id, extra_id], (err, result) => {
    if (result.length > 0) {
      return res.send({ message: "Already assigned" });
    }

    const insertSql = `
      INSERT INTO assignments (need_id, extra_id, volunteer_name, status)
      VALUES (?, ?, ?, 'Assigned')
    `;

    db.query(insertSql, [need_id, extra_id, volunteer_name], (err) => {
      if (err) return res.status(500).send("Database error");

      res.send({ message: "Pickup assigned successfully" });
    });
  });
});

/* =====================
   ADMIN
===================== */
app.get("/api/admin/need-food", (req, res) => {
  db.query("SELECT * FROM need_food", (err, result) => {
    if (err) return res.status(500).send("Server error");
    res.send(result);
  });
});

app.get("/api/admin/extra-food", (req, res) => {
  db.query("SELECT * FROM extra_food", (err, result) => {
    if (err) return res.status(500).send("Server error");
    res.send(result);
  });
});

/* =====================
   TEST
===================== */
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* =====================
   START SERVER
===================== */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});