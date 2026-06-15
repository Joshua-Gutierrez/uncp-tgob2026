markdown# TransformaGob 2026 — UNCP Huancayo

Sistema de innovación digital pública desarrollado para la **Hackathón Transformagob 2026**, organizada por la Secretaría de Gobierno y Transformación Digital (SGTD-PCM).

## Desafío atendido

**Entidad proponente:** Universidad Nacional del Centro del Perú (UNCP)

> *"¿Cómo podríamos ayudar a los representantes de comunidades campesinas, urbanas y gobiernos locales de Huancayo a comprender qué apoyo pueden solicitar a la UNCP, con quién comunicarse y cómo iniciar una solicitud de proyección social, sin tener que acudir presencialmente para orientarse?"*

## Solución

Sistema web que conecta comunidades rurales y urbanas de Huancayo con las facultades de la UNCP mediante un flujo digital completo:

1. **Orientación** — El ciudadano accede desde cualquier dispositivo y comprende qué servicios puede solicitar a la UNCP, disponible en Español y Quechua.
2. **Solicitud** — A través del bot simulado, registra su necesidad con descripción, categoría y ubicación GPS o dirección en texto.
3. **Seguimiento** — Con el código de ticket recibido, consulta el estado de su solicitud en tiempo real.
4. **Gestión** — El personal de la UNCP modera, adopta y resuelve solicitudes desde el panel administrativo con mapa georreferenciado.

## URLs del sistema en producción

| Módulo | URL |
|---|---|
| Inicio | https://uncp-tgob2026.vercel.app |
| Mapa interactivo | https://uncp-tgob2026.vercel.app/mapa |
| ¿Qué pedir? | https://uncp-tgob2026.vercel.app/orientacion |
| Directorio UNCP | https://uncp-tgob2026.vercel.app/directorio |
| Seguimiento de ticket | https://uncp-tgob2026.vercel.app/seguimiento |
| Bot ciudadano | https://uncp-tgob2026.vercel.app/bot |
| Panel administrativo | https://uncp-tgob2026.vercel.app/admin |



## Arquitectura tecnológica
┌─────────────────────────────────────────────────────────┐

│  CIUDADANO (navegador web / móvil)                      │

│  Bot simulado · Mapa · Seguimiento · Directorio         │

└─────────────────────┬───────────────────────────────────┘

│ HTTPS / REST

┌─────────────────────▼───────────────────────────────────┐

│  FRONTEND — React 18 + Vite + TypeScript                │

│  Leaflet.js + OpenStreetMap · react-icons               │

│  Deploy: Vercel (plan gratuito)                         │

└─────────────────────┬───────────────────────────────────┘

│ REST API

┌─────────────────────▼───────────────────────────────────┐

│  BACKEND — Node.js + NestJS + Prisma ORM                │

│  Endpoints REST · CORS configurado                      │

│  Deploy: Render (plan gratuito)                         │

└─────────────────────┬───────────────────────────────────┘

│ PostgreSQL connection

┌─────────────────────▼───────────────────────────────────┐

│  BASE DE DATOS — PostgreSQL 15 + PostGIS                │

│  Tablas: solicitudes · facultades · moderadores         │

│  Índice geoespacial GIST para consultas de mapa         │

│  Hosting: Supabase (plan gratuito)                      │

└─────────────────────────────────────────────────────────┘

## Stack tecnológico

| Componente | Tecnología | Licencia | Costo |
|---|---|---|---|
| Frontend | React 18 + Vite + TypeScript | MIT | Gratis |
| Backend | Node.js + NestJS | MIT | Gratis |
| ORM | Prisma | Apache 2.0 | Gratis |
| Base de datos | PostgreSQL 15 | PostgreSQL License | Gratis |
| Geoespacial | PostGIS | GPL-2 | Gratis |
| Mapas | Leaflet.js | BSD-2 | Gratis |
| Tiles de mapa | OpenStreetMap | ODbL | Gratis |
| Iconos | React Icons | MIT | Gratis |
| Hosting frontend | Vercel | Propietario | Gratis |
| Hosting backend | Render | Propietario | Gratis |
| Hosting BD | Supabase | Apache 2.0 | Gratis |

## Estructura del repositorio
uncp-tgob2026/

├── backend/                    # API REST con NestJS

│   ├── src/

│   │   ├── facultades/         # Módulo de facultades UNCP

│   │   ├── solicitudes/        # Módulo de tickets ciudadanos

│   │   ├── prisma/             # Servicio de conexión a BD

│   │   ├── app.module.ts       # Módulo principal

│   │   └── main.ts             # Entry point con CORS

│   ├── prisma/

│   │   └── schema.prisma       # Esquema de base de datos

│   └── package.json

├── frontend/                   # SPA con React + Vite

│   ├── src/

│   │   ├── components/

│   │   │   └── Navbar.tsx      # Navegación principal

│   │   └── pages/

│   │       ├── LandingPage.tsx # Página de inicio

│   │       ├── MapaPanel.tsx   # Mapa interactivo

│   │       ├── Orientacion.tsx # ¿Qué puedo pedir?

│   │       ├── Directorio.tsx  # Directorio de facultades

│   │       ├── Seguimiento.tsx # Seguimiento de ticket

│   │       ├── BotSimulado.tsx # Bot ciudadano

│   │       └── AdminPanel.tsx  # Panel administrativo

│   └── package.json

└── README.md

## Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/solicitudes` | Listar todas las solicitudes |
| GET | `/api/solicitudes/geojson` | GeoJSON para el mapa Leaflet |
| POST | `/api/solicitudes` | Crear nueva solicitud |
| PATCH | `/api/solicitudes/:id/estado` | Actualizar estado y facultad |
| PATCH | `/api/solicitudes/:id/coordenadas` | Asignar coordenadas manuales |
| GET | `/api/facultades` | Listar facultades UNCP |

## Esquema de base de datos

```sql
-- Habilitar extensión geoespacial
CREATE EXTENSION IF NOT EXISTS postgis;

-- Tabla principal de solicitudes
CREATE TABLE solicitudes (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id      TEXT NOT NULL,                    -- Anonimizado
  categoria       TEXT NOT NULL,                    -- Agronomía, Zootecnia, etc.
  descripcion     TEXT,
  foto_url        TEXT,
  ubicacion       GEOGRAPHY(Point, 4326),           -- PostGIS
  tipo_ubicacion  TEXT CHECK (tipo_ubicacion IN ('GPS','TEXTO')),
  ubicacion_texto TEXT,                             -- Dirección escrita
  estado          TEXT DEFAULT 'Pendiente'
                  CHECK (estado IN ('Pendiente','En Proceso','Resuelto')),
  idioma          TEXT DEFAULT 'es',                -- es / qu (quechua)
  latitud         FLOAT,
  longitud        FLOAT,
  facultad_id     UUID REFERENCES facultades(id),
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- Índice geoespacial
CREATE INDEX idx_solicitudes_ubicacion
  ON solicitudes USING GIST(ubicacion);
```

## Despliegue propio (instrucciones)

### Requisitos previos
- Node.js 18+
- Cuenta en Supabase (gratuita)
- Cuenta en Render (gratuita)
- Cuenta en Vercel (gratuita)

### 1. Clonar el repositorio

```bash
git clone https://github.com/Joshua-Gutierrez/uncp-tgob2026.git
cd uncp-tgob2026
```

### 2. Configurar la base de datos

Crear proyecto en [supabase.com](https://supabase.com) y ejecutar el SQL del esquema anterior en el SQL Editor. Luego habilitar PostGIS:

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
```

### 3. Configurar el backend

```bash
cd backend
npm install
```

Crear archivo `.env`:

```env
DATABASE_URL=postgresql://postgres.[PROJECT]:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true
SUPABASE_URL=https://[PROJECT].supabase.co
SUPABASE_ANON_KEY=[ANON_KEY]
PORT=3000
```

```bash
npx prisma generate
npm run start:dev
```

### 4. Configurar el frontend

```bash
cd frontend
npm install
```

Crear archivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

```bash
npm run dev
```

### 5. Deploy en producción

**Backend en Render:**
- Build Command: `npm install && npx prisma generate && npm run build`
- Start Command: `node dist/main.js`
- Variables de entorno: las mismas del `.env`

**Frontend en Vercel:**
- Root Directory: `frontend`
- Framework: Vite
- Variable de entorno: `VITE_API_URL=https://[tu-api].onrender.com/api`

## Privacidad y datos

- No se procesan datos personales reales
- Todos los datos del sistema son **sintéticos y anonimizados**
- Los `usuario_id` son códigos aleatorios (`anon_001`, `anon_xyz`)
- Las coordenadas corresponden a ubicaciones públicas reales de Huancayo
- Cumple con el artículo 16 de las bases de la Hackathón Transformagob 2026

## Declaración de uso de IA generativa

Este proyecto fue desarrollado con asistencia de **Claude (Anthropic)** como herramienta de apoyo al desarrollo, documentación y diseño del prototipo. El equipo revisó, validó y asume responsabilidad por todos los contenidos, código y componentes incorporados en la solución, conforme al artículo 17 de las bases de la Hackathón Transformagob 2026.

## Licencia

Este proyecto está publicado bajo licencia **MIT**.
MIT License

Copyright (c) 2026 TransformaGob — UNCP Huancayo

Cualquier entidad pública puede usar, adaptar y distribuir este código libremente, conforme al artículo 29 del Decreto Legislativo N.° 1412 (Ley de Gobierno Digital).

## Equipo

Desarrollado para la Hackathón Transformagob 2026  
Universidad Nacional del Centro del Perú — Huancayo, Junín, Perú