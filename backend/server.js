require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
// Try to connect
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database!');
});

// GET all tasks
app.get('/tasks', (req, res) => {
    const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// POST a new task
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).send({ message: 'Task title is required' });
    }

    // New tasks always start as 'To Do'
    const sql = 'INSERT INTO tasks (title) VALUES (?)';
    db.query(sql, [title], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ id: result.insertId, title, status: 'To Do' });
    });
});

// PUT to update a task's status
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const sql = 'UPDATE tasks SET status = ? WHERE id = ?';
    db.query(sql, [status, id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Task status updated' });
    });
});

// DELETE a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM tasks WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Task deleted' });
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});