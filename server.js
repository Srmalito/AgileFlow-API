import express from 'express';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const app = express();
app.use(express.json());

// Base de datos (SQLite)
let db;
async function setupDatabase() {
    db = await open({
        filename: './agileflow.db',
        driver: sqlite3.Database
    });
    
    await db.exec(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'To Do'
        )
    `);
    console.log("✅ Base de datos SQLite conectada y tabla 'tasks' lista.");
}

// Servir archivos estáticos (Frontend Kanban)
app.use(express.static('public'));

// Rutas API (Enfoque Kanban)
app.post('/tasks', async (req, res) => {
    const { title, description } = req.body;
    const result = await db.run(
        'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
        [title, description, 'To Do']
    );
    res.json({ id: result.lastID, title, description, status: 'To Do' });
});

app.get('/tasks', async (req, res) => {
    const tasks = await db.all('SELECT * FROM tasks');
    res.json(tasks);
});

app.put('/tasks/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['To Do', 'In Progress', 'Done'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: "Estado inválido. Use 'To Do', 'In Progress' o 'Done'." });
    }
    
    await db.run('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
    const updatedTask = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(updatedTask);
});

// Levantar el servidor
setupDatabase().then(() => {
    app.listen(3000, () => {
        console.log("🚀 Servidor AgileFlow corriendo en http://localhost:3000");
    });
});
