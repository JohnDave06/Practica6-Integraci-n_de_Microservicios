const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos
const db = new sqlite3.Database(path.join(__dirname, 'postulaciones.db'));

// Crear tabla
db.run(`
  CREATE TABLE IF NOT EXISTS postulaciones (
    id INTEGER PRIMARY KEY,
    nombre_solicitante TEXT,
    correo TEXT,
    nombre_mascota TEXT,
    experiencia_previa TEXT,
    descripcion_hogar TEXT,
    estado TEXT DEFAULT 'En revisión',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'ms-postulaciones' });
});

// Endpoints
app.get('/api/postulaciones', (req, res) => {
  db.all('SELECT * FROM postulaciones', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Error' });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/postulaciones', (req, res) => {
  const { nombre_solicitante, correo, nombre_mascota, experiencia_previa, descripcion_hogar } = req.body;

  // Verificar que no exista duplicada
  db.get(
    'SELECT * FROM postulaciones WHERE nombre_solicitante = ? AND nombre_mascota = ?',
    [nombre_solicitante, nombre_mascota],
    (err, row) => {
      if (row) {
        res.status(409).json({ error: 'Ya existe postulación' });
        return;
      }

      // Insertar
      db.run(
        'INSERT INTO postulaciones (nombre_solicitante, correo, nombre_mascota, experiencia_previa, descripcion_hogar) VALUES (?, ?, ?, ?, ?)',
        [nombre_solicitante, correo, nombre_mascota, experiencia_previa || '', descripcion_hogar || ''],
        function(err) {
          if (err) {
            res.status(500).json({ error: 'Error al guardar' });
            return;
          }
          res.status(201).json({ id: this.lastID, mensaje: 'Postulación creada' });
        }
      );
    }
  );
});

app.get('/api/postulaciones/estadisticas', (req, res) => {
  db.all('SELECT COUNT(*) as total FROM postulaciones', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Error' });
      return;
    }
    res.json({ total: rows[0].total });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
