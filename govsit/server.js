const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

// 🔥 Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

const PORT = 4000;
const SECRET = "gov-secret-key";

// Fake users database
const users = [
  {
    id: 1,
    username: "harish",
    password: "1234",
    eligibleCourses: ["java", "ml"]
  }
];

/* =========================
   LOGIN API
========================= */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    {
      id: user.id,
      eligibleCourses: user.eligibleCourses
    },
    SECRET,
    { expiresIn: "10m" }
  );

  res.json({
    token,
    eligibleCourses: user.eligibleCourses
  });
});

/* =========================
   DEFAULT ROUTE
========================= */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Government site running on http://localhost:${PORT}`);
});
