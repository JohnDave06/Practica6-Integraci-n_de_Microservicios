# AdoptaYa - Práctica 6: Integración de Microservicios

## Equipo 7

Sarmiento Totolhua Angel
Vergara Navarro Jonathan

---

## 📋 Descripción del Proyecto

Plataforma web de **adopción de mascotas** construida con una arquitectura de **microservicios**. El sistema integra un frontend Angular con 3 microservicios independientes (mascotas, postulaciones, contacto) usando Node.js/Express y SQLite.

### Características Principales

- ✅ Catálogo de mascotas disponibles
- ✅ Formulario de postulación para adopción
- ✅ Sistema de contacto
- ✅ Historial de postulaciones
- ✅ API REST con validación
- ✅ Containerización con Docker

---

## 🏗️ Estructura del Proyecto

```
Práctica6_Integración_de_Microservicios/
├── frontend/                      # Aplicación Angular (v20.3.0)
│   ├── src/
│   │   └── app/
│   │       ├── screens/          # Componentes de pantallas
│   │       ├── partials/         # Componentes reutilizables
│   │       ├── services/         # Servicios HTTP
│   │       ├── models/           # Interfaces TypeScript
│   │       └── data/             # Datos auxiliares
│   └── package.json
│
├── backend/                       # Microservicios Node.js
│   ├── ms-mascotas/              # Gestión de mascota (puerto 3001)
│   ├── ms-postulaciones/         # Gestión de postulaciones (puerto 3002)
│   ├── ms-contacto/              # Gestión de contacto (puerto 3003)
│   └── docker-compose.yml        # Orquestación de servicios
│
├── docker-compose.yml            # Configuración principal de Docker
└── README.md
```

---

## 🚀 Instalación y Ejecución

### Requisitos Previos

- Node.js v20+ (o usar Docker)
- npm o yarn
- Docker & Docker Compose (opcional, para containerización)

### Opción 1: Ejecución Local (Desarrollo)

#### 1. Frontend (Angular)

```bash
cd frontend
npm install
npm start
```

La aplicación estará disponible en: `http://localhost:4200`

#### 2. Microservicio de Mascotas

```bash
cd backend/ms-mascotas
npm install
npm start
```

API en: `http://localhost:3001`

#### 3. Microservicio de Postulaciones

```bash
cd backend/ms-postulaciones
npm install
npm start
```

API en: `http://localhost:3002`

#### 4. Microservicio de Contacto

```bash
cd backend/ms-contacto
npm install
npm start
```

API en: `http://localhost:3003`

### Opción 2: Ejecución con Docker

```bash
docker-compose up --build
```

Todos los servicios se iniciarán automáticamente:

- Frontend: `http://localhost:4200`
- ms-mascotas: `http://localhost:3001`
- ms-postulaciones: `http://localhost:3002`
- ms-contacto: `http://localhost:3003`

---

## 📡 Endpoints API

### ms-mascotas (Puerto 3001)

- `GET /api/mascotas` - Obtener todas las mascotas
- `GET /api/mascotas/:id` - Obtener una mascota específica
- `GET /health` - Health check

### ms-postulaciones (Puerto 3002)

- `GET /api/postulaciones` - Obtener todas las postulaciones
- `POST /api/postulaciones` - Crear nueva postulación
- `GET /api/postulaciones/estadisticas` - Obtener estadísticas
- `GET /health` - Health check

### ms-contacto (Puerto 3003)

- `GET /api/mensajes` - Obtener todos los mensajes
- `POST /api/mensajes` - Enviar nuevo mensaje
- `GET /health` - Health check

---

## 🛣️ Rutas Frontend

| Ruta             | Componente               | Descripción                               |
| ---------------- | ------------------------ | ----------------------------------------- |
| `/`              | CatalogoScreen           | Página principal con catálogo de mascotas |
| `/catalogo`      | CatalogoScreen           | Listado de mascotas disponibles           |
| `/detalle/:id`   | DetalleScreen            | Detalles de una mascota específica        |
| `/postular`      | PostulacionScreen        | Formulario de postulación                 |
| `/contacto`      | ContactoScreen           | Formulario de contacto                    |
| `/postulaciones` | PostulacionesListaScreen | Historial de postulaciones                |

---

## 📁 Bases de Datos

Cada microservicio tiene su propia base de datos SQLite:

### mascotas.db

- Tabla: `mascotas`
- Campos: id, nombre, especie, edad, tamano, descripcion, imagen, requisitos

### postulaciones.db

- Tabla: `postulaciones`
- Campos: id, nombre_solicitante, correo, nombre_mascota, experiencia_previa, descripcion_hogar, estado, fecha_creacion

### contacto.db

- Tabla: `mensajes`
- Campos: id, nombre, correo, mensaje, fecha_creacion

---

## 🔧 Tecnologías Utilizadas

- **Frontend**: Angular 20.3.0, TypeScript, RxJS, SCSS
- **Backend**: Node.js, Express 4.18.2, SQLite3
- **DevOps**: Docker, Docker Compose
- **Control de Versión**: Git
---