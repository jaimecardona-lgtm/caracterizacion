# Caracterización Territorial

Sistema full-stack para digitalización de fichas de caracterización de hogares vulnerables.

## 🏗️ Arquitectura

Monorepo con separación clara de frontend y backend:

```
caracterizacion/
├── frontend/              # React 18 + TypeScript + Vite
├── backend/               # FastAPI + Python
├── supabase/              # Configuración Supabase
│   ├── migrations/        # Migraciones SQL
│   └── seed/              # Datos iniciales
└── docs/                  # Documentación
```

## 🚀 Stack Tecnológico

### Frontend
- React 18 con TypeScript
- Vite
- Tailwind CSS
- React Router
- React Hook Form + Zod
- Recharts para gráficos
- Supabase Auth
- Lucide React

### Backend
- Python con FastAPI
- Pydantic v2
- Supabase Python SDK
- Uvicorn

### Base de Datos
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage

## 📋 Requisitos

- Node.js 18+
- Python 3.10+
- Cuenta Supabase
- Git

## 🛠️ Instalación

### 1. Variables de Entorno

**Backend** (`backend/.env`):
```
BACKEND_SUPABASE_URL=https://your-project.supabase.co
BACKEND_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ENVIRONMENT=development
DEBUG=true
CORS_ORIGINS=["http://localhost:5173","http://localhost:3000"]
```

**Frontend** (`frontend/.env`):
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_BACKEND_URL=http://localhost:8000
```

### 2. Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

Accesible en `http://localhost:8000`  
Documentación: `http://localhost:8000/docs`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Accesible en `http://localhost:5173`

## ✅ Funcionalidades Implementadas

### Frontend
- ✅ Login y Signup con Supabase
- ✅ Layout principal con sidebar y header
- ✅ Wizard completo de 16 pasos para caracterizaciones
- ✅ Validación de formularios (React Hook Form + Zod)
- ✅ Guardado de borradores
- ✅ Lista de encuestas con filtros
- ✅ Dashboard con gráficos reales (Recharts)
- ✅ Páginas protegidas con autenticación
- ✅ Diseño responsive

### Backend
- ✅ API FastAPI completa
- ✅ Autenticación con JWT de Supabase
- ✅ CRUD de encuestas
- ✅ Servicios de negocio
- ✅ Endpoints de estadísticas
- ✅ Manejo de errores
- ✅ CORS configurado
- ✅ Swagger/OpenAPI

## 🚦 Rutas Principales

### Autenticación
- `POST /api/auth/signup` - Registro
- `POST /api/auth/login` - Login
- `GET /api/me` - Usuario actual (requiere auth)

### Encuestas
- `POST /api/surveys` - Crear encuesta
- `GET /api/surveys` - Listar encuestas
- `GET /api/surveys/{id}` - Obtener encuesta
- `PUT /api/surveys/{id}` - Actualizar encuesta
- `POST /api/surveys/{id}/complete` - Completar encuesta

### Dashboard
- `GET /api/dashboard/summary` - Resumen
- `GET /api/dashboard/population` - Población
- `GET /api/dashboard/income` - Ingresos
- `GET /api/dashboard/housing` - Vivienda
- `GET /api/dashboard/needs` - Necesidades

## 👥 Roles

- **admin** - Acceso completo
- **surveyor** - Crear y editar propias encuestas
- **analyst** - Ver encuestas y dashboards

## 📦 Build y Deploy

### Frontend
```bash
cd frontend
npm run build
# Archivos en: dist/
```

### Backend
```bash
# Crear imagen Docker
docker build -t caracterizacion-backend .
docker run -p 8000:8000 caracterizacion-backend
```

## 📝 Notas de Desarrollo

- Las tablas de Supabase deben crearse manualmente o con migraciones SQL
- El JWT viene de Supabase Auth, no se genera localmente
- Los borradores se guardan con `status: draft`
- Las encuestas completadas se marcan con `status: completed`

## 🔐 Seguridad

- Autenticación con Supabase Auth + JWT
- Service role key solo en backend
- CORS configurado
- Validación en frontend y backend

---

**Versión:** 1.0.0  
**Última actualización:** 2026-08-08