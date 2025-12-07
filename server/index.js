const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory tasks
let tasks = [];
let nextId = 1;

// Base route
app.get("/", (req, res) => {
    res.send("Backend is running!");
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Add a new task
app.post("/api/tasks", (req, res) => {
    const { text } = req.body;
    const newTask = { id: nextId++, text, completed: false };
    tasks.push(newTask);
    res.json(newTask);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({ success: true });
});

// Update a task
app.put("/api/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { completed } = req.body;
    tasks = tasks.map(t => t.id === id ? { ...t, completed } : t);
    res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
