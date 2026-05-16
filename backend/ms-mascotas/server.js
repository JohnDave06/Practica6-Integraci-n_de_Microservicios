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
    descripcion: 'Una perrita muy juguetona y cariñosa',
    imagen: 'https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg',
    requisitos: 'Espacio amplio'
  },
  {
    id: 2,
    nombre: 'Misu',
    especie: 'Gato',
    edad: 1,
    tamano: 'Pequeño',
    descripcion: 'Gatito tranquilo e independiente',
    imagen: 'https://cdn.pixabay.com/photo/2014/11/30/14/11/cat-551554_1280.jpg',
    requisitos: 'Hogar tranquilo'
  },
  {
    id: 3,
    nombre: 'Rocky',
    especie: 'Perro',
    edad: 4,
    tamano: 'Grande',
    descripcion: 'Protector y leal, ideal para familias',
    imagen: 'https://images.dog.ceo/breeds/german-shepherd/n02106662_16149.jpg',
    requisitos: 'Experiencia en razas grandes'
  },
  {
    id: 4,
    nombre: 'Nina',
    especie: 'Gato',
    edad: 3,
    tamano: 'Pequeño',
    descripcion: 'Gata juguetona y sociable',
    imagen: 'https://cdn.pixabay.com/photo/2016/08/09/17/52/domestic-cat-1577428_1280.jpg',
    requisitos: 'Tiempo de interacción diaria'
  },
  {
    id: 5,
    nombre: 'Max',
    especie: 'Perro',
    edad: 3,
    tamano: 'Mediano',
    descripcion: 'Perro amigable y sociable con otros animales',
    imagen: 'https://images.dog.ceo/breeds/labrador/Lab-mix-adult-male.jpg',
    requisitos: 'Familia activa'
  },
  {
    id: 6,
    nombre: 'Camila',
    especie: 'Gato',
    edad: 2,
    tamano: 'Pequeño',
    descripcion: 'Gata mimosa y juguetona',
    imagen: 'https://cdn.pixabay.com/photo/2019/03/15/09/39/cat-4056278_1280.jpg',
    requisitos: 'Cepillado regular'
  },
  {
    id: 7,
    nombre: 'Oscar',
    especie: 'Perro',
    edad: 1,
    tamano: 'Pequeño',
    descripcion: 'Cachorro energético y mordedor de juguetes',
    imagen: 'https://images.dog.ceo/breeds/corgi-pembroke/cooper1.jpg',
    requisitos: 'Adiestramiento y paciencia'
  },
  {
    id: 8,
    nombre: 'Nala',
    especie: 'Gato',
    edad: 5,
    tamano: 'Mediano',
    descripcion: 'Gata adulta tranquila y cariñosa',
    imagen: 'https://cdn.pixabay.com/photo/2017/07/25/01/22/cat-2534027_1280.jpg',
    requisitos: 'Ambiente seguro'
  },
  {
    id: 9,
    nombre: 'Simba',
    especie: 'Perro',
    edad: 6,
    tamano: 'Grande',
    descripcion: 'Perro mayor muy calmado y dulce',
    imagen: 'https://images.dog.ceo/breeds/ridgeback-rhodesian/n02091032_4589.jpg',
    requisitos: 'Familia paciente con senior'
  },
  {
    id: 10,
    nombre: 'Fluffy',
    especie: 'Gato',
    edad: 3,
    tamano: 'Pequeño',
    descripcion: 'Gato peludo que adora ser acariciado',
    imagen: 'https://cdn.pixabay.com/photo/2016/12/13/05/15/puppy-1903313_1280.jpg',
    requisitos: 'Cepillado regular'
  },
  {
    id: 11,
    nombre: 'Thor',
    especie: 'Perro',
    edad: 2,
    tamano: 'Grande',
    descripcion: 'Perro fuerte y protector',
    imagen: 'https://images.dog.ceo/breeds/boxer/n02108089_11627.jpg',
    requisitos: 'Dueño experimentado'
  },
  {
    id: 12,
    nombre: 'Bella',
    especie: 'Gato',
    edad: 2,
    tamano: 'Pequeño',
    descripcion: 'Gata cariñosa que busca compañía',
    imagen: 'https://cdn.pixabay.com/photo/2017/10/06/09/53/kitten-2821900_1280.jpg',
    requisitos: 'Ambiente con otros gatos'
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

// POST - Crear nueva mascota
app.post('/api/mascotas', (req, res) => {
  const { nombre, especie, edad, tamano, descripcion, imagen, requisitos } = req.body;

  // Validar campos requeridos
  if (!nombre || !especie || !edad || !tamano || !descripcion || !imagen || !requisitos) {
    res.status(400).json({ error: 'Faltan campos requeridos' });
    return;
  }

  db.run(
    'INSERT INTO mascotas (nombre, especie, edad, tamano, descripcion, imagen, requisitos) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [nombre, especie, edad, tamano, descripcion, imagen, requisitos],
    function (err) {
      if (err) {
        res.status(500).json({ error: 'Error al crear mascota' });
        return;
      }
      res.status(201).json({ id: this.lastID, nombre, especie, edad, tamano, descripcion, imagen, requisitos });
    }
  );
});

// PUT - Actualizar mascota
app.put('/api/mascotas/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, especie, edad, tamano, descripcion, imagen, requisitos } = req.body;

  db.run(
    'UPDATE mascotas SET nombre = ?, especie = ?, edad = ?, tamano = ?, descripcion = ?, imagen = ?, requisitos = ? WHERE id = ?',
    [nombre, especie, edad, tamano, descripcion, imagen, requisitos, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: 'Error al actualizar mascota' });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Mascota no encontrada' });
        return;
      }
      res.json({ id: parseInt(id), nombre, especie, edad, tamano, descripcion, imagen, requisitos });
    }
  );
});

// DELETE - Eliminar mascota
app.delete('/api/mascotas/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM mascotas WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(500).json({ error: 'Error al eliminar mascota' });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Mascota no encontrada' });
      return;
    }
    res.json({ mensaje: 'Mascota eliminada exitosamente' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});

