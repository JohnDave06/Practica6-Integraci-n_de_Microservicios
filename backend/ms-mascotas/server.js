const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos
const db = new sqlite3.Database(path.join(__dirname, 'mascotas.db'));

// Crear tabla si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS mascotas (
    id INTEGER PRIMARY KEY,
    nombre TEXT,
    especie TEXT,
    edad INTEGER,
    tamano TEXT,
    descripcion TEXT,
    imagen TEXT,
    requisitos TEXT
  )
`);

// Insertar datos de prueba
const mascotas = [
  {
    id: 1,
    nombre: 'Luna',
    especie: 'Perro',
    edad: 2,
    tamano: 'Mediano',
    descripcion: 'Una perrita muy juguetona',
    imagen: 'https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg',
    requisitos: 'Espacio amplio'
  },
  {
    id: 2,
    nombre: 'Misu',
    especie: 'Gato',
    edad: 1,
    tamano: 'Pequeño',
    descripcion: 'Gatito tranquilo',
    imagen: 'https://cdn.pixabay.com/photo/2014/11/30/14/11/cat-551554_1280.jpg',
    requisitos: 'Hogar tranquilo'
  },
  {
    id: 3,
    nombre: 'Rocky',
    especie: 'Perro',
    edad: 4,
    tamano: 'Grande',
    descripcion: 'Protector y leal',
    imagen: 'https://images.dog.ceo/breeds/german-shepherd/n02106662_16149.jpg',
    requisitos: 'Experiencia en razas grandes'
  }
];

// Insertar datos si la tabla está vacía
db.get('SELECT COUNT(*) as count FROM mascotas', (err, row) => {
  if (err) {
    console.error('Error al verificar tabla:', err);
    return;
  }
  if (row && row.count === 0) {
    mascotas.forEach(m => {
      db.run(
        'INSERT INTO mascotas VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [m.id, m.nombre, m.especie, m.edad, m.tamano, m.descripcion, m.imagen, m.requisitos]
      );
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'ms-mascotas' });
});

// Endpoints
app.get('/api/mascotas', (req, res) => {
  db.all('SELECT * FROM mascotas', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Error' });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/mascotas/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM mascotas WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: 'Error' });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'No encontrada' });
      return;
    }
    res.json(row);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});

