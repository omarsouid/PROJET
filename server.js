const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- 1. Connection Database ---
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "gestion_stages_formations"
});

db.connect(err => {
  if (err) console.error("❌ MySQL Error:", err.message);
  else console.log("✅ Database Connected & Ready!");
});

// --- 2. Register (التسجيل في زوز جداول) ---
app.post("/register", (req, res) => {
  const { nom, prenom, email, password } = req.body;

  // نزيدوه في جدول employe للـ Auth
  const sqlUser = "INSERT INTO employe (nom, prenom, email, password, role) VALUES (?, ?, ?, ?, 'student')";
  
  db.query(sqlUser, [nom, prenom, email, password], (err, result) => {
    if (err) return res.status(500).json({ Status: "Error", Message: "Email existe déjà!" });

    // نزيدوه في جدول stagiaire باش يلقى بلاصتو مبعد
    const sqlStag = "INSERT INTO stagiaire (nom, prenom, email, password) VALUES (?, ?, ?, ?)";
    db.query(sqlStag, [nom, prenom, email, password], (err2) => {
      if (err2) return res.status(500).json({ Status: "Error" });
      return res.json({ Status: "Success" });
    });
  });
});

// --- 3. Login (الدخول وإرسال الـ Role) ---
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM employe WHERE email = ? AND password = ?";
  
  db.query(sql, [email, password], (err, data) => {
    if (err) return res.status(500).json({ Status: "Error" });
    if (data.length > 0) {
      const token = jwt.sign({ id: data[0].id, role: data[0].role }, "ayoub_secret_key", { expiresIn: "1h" });
      return res.json({ 
        Status: "Success", 
        Token: token, 
        Role: data[0].role, 
        Email: data[0].email,
        Prenom: data[0].prenom 
      });
    } else {
      return res.json({ Status: "Error", Message: "Email ou mot de passe incorrect!" });
    }
  });
});

// --- 4. Update Stagiaire (تكملة البيانات في صفحة Selection) ---
app.put("/update-stagiaire", (req, res) => {
  const { etablissement, sujet, dateDebut, dateFin, email } = req.body;
  const sql = "UPDATE stagiaire SET etablissement = ?, sujet = ?, dateDebut = ?, dateFin = ?, statut = 'en attente' WHERE email = ?";
  
  db.query(sql, [etablissement, sujet, dateDebut, dateFin, email], (err, result) => {
    if (err) return res.status(500).json({ Status: "Error" });
    return res.json({ Status: "Success" });
  });
});

// --- 5. AI Mentor (Gemini) ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  try {
    const { message, userName } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const context = `Tu es un mentor IA pour Ayoub Dridi, étudiant en PFE au CNI. Réponds en Arabe Tunisien (Darija). Message: ${message}`;
    const result = await model.generateContent(context);
    const response = await result.response;
    res.json({ reply: response.text() });
  } catch (error) {
    res.status(500).json({ reply: "AI Error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));