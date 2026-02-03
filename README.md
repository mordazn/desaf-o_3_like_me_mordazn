# Like Me API (Parte I)

API Express para crear y listar posts en PostgreSQL.

## Estructura
- index.js
- db.js
- routes/posts.js
- database.sql
- .env.example
- package.json

## Base de datos
Ejecuta:
```sql
CREATE DATABASE likeme;
\c likeme;
CREATE TABLE posts (
  id SERIAL,
  titulo VARCHAR(25),
  img VARCHAR(1000),
  descripcion VARCHAR(255),
  likes INT
);
```

## Variables de entorno
Copia `.env.example` a `.env` y ajusta:
```
PORT=3000
PGHOST=localhost
PGPORT=5432
PGDATABASE=likeme
PGUSER=postgres
PGPASSWORD=postgres
```

## Instalación y ejecución
```
npm install
npm run dev   # nodemon
# o
npm start
```

## Rutas
- GET /posts
- POST /posts  (body JSON: { "titulo": "...", "img": "...", "descripcion": "..." })
