

// Add this right before app.listen(...) or export default app
app.get('/', (req, res) => {
  res.json({ message: "API is working properly!" });
});

import express from "express";
import cors from "cors";
import db, { initDb } from "../db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Initialize DB table on startup
initDb().catch(console.error);

// ------------------- CRUD ENDPOINTS -------------------

// 1. CREATE USER (POST /api/users)
app.post("/api/users", async (req, res) => {
  try {
    const {
      user_login, user_pass, fname, lname, gender,
      user_level, branch_cd, email, user_activation_key, isActive
    } = req.body;

    const result = await db.execute({
      sql: `INSERT INTO users (user_login, user_pass, fname, lname, gender, user_level, branch_cd, email, user_activation_key, isActive) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        user_login || "", user_pass || "", fname, lname, gender,
        user_level ?? 0, branch_cd || "", email || "", user_activation_key || "", isActive ?? 1
      ]
    });

    res.status(201).json({ success: true, insertedId: Number(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. READ ALL USERS (GET /api/users)
app.get("/api/users", async (req, res) => {
  try {
    const result = await db.execute("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. READ USER BY ID (GET /api/users/:id)
app.get("/api/users/:id", async (req, res) => {
  try {
    const result = await db.execute({
      sql: "SELECT * FROM users WHERE user_id = ?",
      args: [req.params.id]
    });
    if (result.rows.length === 0) return res.status(404).json({ error: "User not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. UPDATE USER (PUT /api/users/:id)
app.put("/api/users/:id", async (req, res) => {
  try {
    const { fname, lname, email, isActive } = req.body;
    await db.execute({
      sql: `UPDATE users SET fname = ?, lname = ?, email = ?, isActive = ? WHERE user_id = ?`,
      args: [fname, lname, email, isActive, req.params.id]
    });
    res.json({ success: true, message: "User updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. DELETE USER (DELETE /api/users/:id)
app.delete("/api/users/:id", async (req, res) => {
  try {
    await db.execute({
      sql: "DELETE FROM users WHERE user_id = ?",
      args: [req.params.id]
    });
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default app;