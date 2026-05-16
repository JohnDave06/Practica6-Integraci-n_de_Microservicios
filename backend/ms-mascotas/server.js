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
const db = new sqlite3.Database(path.join(__dirname, 'mascotas.db'), (err) => {
  if (err) {
    console.error('Error al abrir la base de datos:', err);
  } else {
    console.log('Conectado a la base de datos SQLite');
    initializarDB();
  }
});

// Datos de mascotas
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
    imagen: 'https://images.milenio.com/Mj7I2Lt3vI5VsbJZOiAfmL6PyBI=/345x194/uploads/media/2025/08/10/minina-gatita-empleada-oxxo-puebla-4.jpg',
    requisitos: 'Tiempo de interacción diaria'
  },
  {
    id: 5,
    nombre: 'Max',
    especie: 'Perro',
    edad: 3,
    tamano: 'Mediano',
    descripcion: 'Perro amigable y sociable con otros animales',
    imagen: 'https://pampermut.com/blog/wp-content/uploads/2025/02/Plantilla-Blog-1733-x-1155-px-13.jpg',
    requisitos: 'Familia activa'
  },
  {
    id: 6,
    nombre: 'Camila',
    especie: 'Gato',
    edad: 2,
    tamano: 'Pequeño',
    descripcion: 'Gata mimosa y juguetona',
    imagen: 'https://www.kebuena.com.mx/wp-content/uploads/2020/12/16_-9-17.png',
    requisitos: 'Cepillado regular'
  },
  {
    id: 7,
    nombre: 'Oscar',
    especie: 'Perro',
    edad: 1,
    tamano: 'Pequeño',
    descripcion: 'Cachorro energético y mordedor de juguetes',
    imagen: 'https://img.magnific.com/foto-gratis/perro-pug-aislado-sobre-fondo-blanco_2829-11416.jpg',
    requisitos: 'Adiestramiento y paciencia'
  },
  {
    id: 8,
    nombre: 'Nala',
    especie: 'Gato',
    edad: 5,
    tamano: 'Mediano',
    descripcion: 'Gata adulta tranquila y cariñosa',
    imagen: 'https://www.purina.es/sites/default/files/styles/ttt_image_510/public/2024-02/sitesdefaultfilesstylessquare_medium_440x440public2022-06Siberian20Forest.2.jpg?itok=EKzt0Ezs',
    requisitos: 'Ambiente seguro'
  },
  {
    id: 9,
    nombre: 'Simba',
    especie: 'Perro',
    edad: 6,
    tamano: 'Grande',
    descripcion: 'Perro mayor muy calmado y dulce',
    imagen: 'https://cdn.pixabay.com/photo/2016/12/13/05/15/puppy-1903313_1280.jpg',
    requisitos: 'Familia paciente con senior'
  },
  {
    id: 10,
    nombre: 'Fluffy',
    especie: 'Gato',
    edad: 3,
    tamano: 'Pequeño',
    descripcion: 'Gato peludo que adora ser acariciado',
    imagen: 'https://mivet.com/wp-content/uploads/2024/10/gato-siberiano-imagen.png',
    requisitos: 'Cepillado regular'
  },
  {
    id: 11,
    nombre: 'Thor',
    especie: 'Perro',
    edad: 2,
    tamano: 'Grande',
    descripcion: 'Perro fuerte y protector',
    imagen: 'https://eq2imhfmrcc.exactdn.com/wp-content/uploads/2016/08/golden-retriever.jpg?strip=all',
    requisitos: 'Dueño experimentado'
  },
  {
    id: 12,
    nombre: 'Bella',
    especie: 'Gato',
    edad: 2,
    tamano: 'Pequeño',
    descripcion: 'Gata cariñosa que busca compañía',
    imagen: 'https://gricatsgatospersas.com/wp-content/uploads/2025/01/foca-1.jpg',
    requisitos: 'Ambiente con otros gatos'
  }
];

// Inicializar base de datos
function initializarDB() {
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
  `, (err) => {
    if (err) {
      console.error('Error al crear tabla:', err);
      return;
    }
    
    // Verificar si la tabla está vacía
    db.get('SELECT COUNT(*) as count FROM mascotas', (err, row) => {
      if (err) {
        console.error('Error al contar mascotas:', err);
        return;
      }
      
      if (row && row.count === 0) {
        console.log('Insertando datos de mascotas...');
        // Insertar datos
        let inserted = 0;
        mascotas.forEach(m => {
          db.run(
            'INSERT INTO mascotas (id, nombre, especie, edad, tamano, descripcion, imagen, requisitos) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [m.id, m.nombre, m.especie, m.edad, m.tamano, m.descripcion, m.imagen, m.requisitos],
            function(err) {
              if (err) {
                console.error('Error al insertar mascota:', err);
              } else {
                inserted++;
                if (inserted === mascotas.length) {
                  console.log('✓ ' + inserted + ' mascotas insertadas correctamente');
                }
              }
            }
          );
        });
      } else {
        console.log('✓ Base de datos con ' + row.count + ' mascotas existentes');
      }
    });
  });
}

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

