const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3003;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos
const db = new sqlite3.Database(path.join(__dirname, 'contacto.db'));

// Crear tabla
db.run(`
  CREATE TABLE IF NOT EXISTS mensajes (
    id INTEGER PRIMARY KEY,
    nombre TEXT,
    correo TEXT,
    mensaje TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'ms-contacto' });
});

// Endpoints
app.get('/api/mensajes', (req, res) => {
  db.all('SELECT * FROM mensajes ORDER BY fecha_creacion DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Error' });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/mensajes', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    res.status(400).json({ error: 'Faltan campos' });
    return;
  }

  db.run(
    'INSERT INTO mensajes (nombre, correo, mensaje) VALUES (?, ?, ?)',
    [nombre, correo, mensaje],
    function(err) {
      if (err) {
        res.status(500).json({ error: 'Error al guardar' });
        return;
      }
      res.status(201).json({ id: this.lastID, mensaje: 'Mensaje guardado' });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
