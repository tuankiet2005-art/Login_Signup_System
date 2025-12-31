require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const path = require("path");
const bcrypt = require("bcrypt");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

// Để đọc JSON body
app.use(bodyParser.json());

// Serve file tĩnh (index.html, css, js) từ thư mục /client
app.use(express.static(path.join(__dirname, "..", "client")));

// Demo: lưu user tạm trong RAM
let users = [];

// Tạo token
function generateToken(user) {
  const payload = {
    sub: user.email,
    name: user.fullName,
    phone: user.phone,
  };

  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

// ========== REGISTER ==========
app.post("/api/register", async (req, res) => {
  const { full_name, phone, email, password } = req.body;

  if (!full_name || !phone || !email || !password) {
    return res.status(400).json({ message: "Thiếu dữ liệu" });
  }

  const exist = users.find((u) => u.email === email);
  if (exist) {
    return res.status(400).json({ message: "Email đã tồn tại" });
  }

  const pwdHash = await bcrypt.hash(password, 10);

  const newUser = {
    fullName: full_name,
    phone,
    email,
    passwordHash: pwdHash,
  };

  users.push(newUser);

  const token = generateToken(newUser);

  return res.status(201).json({ message: "Đăng ký thành công", token });
});

// ========== LOGIN ==========
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(400).json({ message: "Sai email hoặc password" });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(400).json({ message: "Sai email hoặc password" });
  }

  const token = generateToken(user);

  return res.json({ message: "Đăng nhập thành công", token });
});

// ========== ROUTE TEST JWT ==========
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;

  if (!auth) return res.status(401).json({ message: "Không có token" });

  const parts = auth.split(" ");
  const token = parts[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Token sai hoặc hết hạn" });
  }
}

app.get("/api/profile", authMiddleware, (req, res) => {
  return res.json({
    message: "OK",
    user: req.user,
  });
});

// ========= START =========
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
