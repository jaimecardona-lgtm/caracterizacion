# Caracterización Socioeconómica y Territorial

Aplicación web full stack para la digitalización de fichas de caracterización territorial y conversión de respuestas en indicadores, gráficos y reportes.

## 🏗️ Arquitectura

Monorepo con separación clara de frontend, backend y base de datos:

```
territorial-characterization/
├── frontend/              # React 18 + TypeScript + Vite
├── backend/               # FastAPI + Python 3.12
├── supabase/
│   ├── migrations/        # SQL versionadas
│   └── seed/              # Datos iniciales
├── docs/                  # Documentación
├── docker-compose.yml
├── .env.example
└── README.md
```

## 🚀 Stack Tecnológico

### Frontend
- **React 18** con TypeScript
- **Vite** para compilación
- **Tailwind CSS** para estilos
- **React Router** para navegación
- **React Hook Form** + **Zod** para validación
- **TanStack Query** para estado del servidor
- **Recharts** para visualizaciones
- **Supabase JS** para cliente
- **Lucide React** para iconos

### Backend
- **Python 3.12** con **FastAPI**
- **Pydantic v2** para validación
- **Supabase Python** para cliente
- **Pandas** para procesamiento de datos
- **ReportLab** para generación de PDF
- **OpenPyXL** para generación de Excel
- **python-jose** para JWT

### Base de Datos
- **Supabase PostgreSQL**
- **Supabase Auth** para autenticación
- **Supabase Storage** para archivos
- **Row Level Security** para autorización
- **Migraciones SQL** versionadas

## 📋 Requisitos

- Node.js 18+
- Python 3.12+
- Docker & Docker Compose
- Cuenta Supabase (proyecto)
- Git

## 🛠️ Instalación

### 1. Clonar repositorio

```bash
git clone <repo-url>
cd caracterizacion
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Editar `.env.local` con credenciales Supabase.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Accesible en `http://localhost:5173`

### 4. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # o: venv\Scripts\activate (Windows)
pip install -r requirements.txt
uvicorn main:app --reload
```

Accesible en `http://localhost:8000`
API docs en `http://localhost:8000/docs`

### 5. Supabase (Local con Docker)

```bash
docker-compose up -d
```

## 📖 Documentación

- [Frontend Setup](./docs/FRONTEND.md)
- [Backend Setup](./docs/BACKEND.md)
- [Database Schema](./docs/DATABASE.md)
- [API Reference](./docs/API.md)
- [Architecture Decision Records](./docs/ADR.md)

## 🔐 Seguridad

- Autenticación con Supabase Auth + JWT
- Row Level Security en todas las tablas
- Validación en frontend y backend
- Auditoría de cambios
- URLs firmadas para acceso a archivos
- Service role solo en backend

## 👥 Roles y Permisos

### Administrador (admin)
- Acceder a todas las encuestas
- Crear y administrar territorios
- Revisar y anular encuestas
- Consultar reportes y gráficos
- Descargar Excel y PDF
- Administrar usuarios y roles

### Encuestador (surveyor)
- Crear nuevas encuestas
- Guardar borradores
- Continuar encuestas incompletas
- Finalizar encuestas
- Consultar solo sus encuestas

### Analista (analyst)
- Consultar estadísticas agregadas
- Usar filtros avanzados
- Descargar reportes
- Sin permisos de modificación

## 📊 Funcionalidades Principales

- ✅ Formulario wizard de 16 pasos
- ✅ Guardado automático de borradores
- ✅ Dashboard con 12 tarjetas de indicadores
- ✅ 13 gráficos interactivos
- ✅ Reportes Excel multi-hoja
- ✅ Reportes PDF ejecutivos
- ✅ Filtros por territorio, fechas, encuestador, estado
- ✅ Auditoría completa de cambios

## 🧪 Pruebas

```bash
# Frontend
cd frontend
npm run test

# Backend
cd backend
pytest
```

## 📦 Build y Deploy

### Frontend

```bash
cd frontend
npm run build
# Archivos en: dist/
```

### Backend

```bash
cd backend
python -m build
# Generar imagen Docker
docker build -t caracterizacion-backend .
```

### Docker

```bash
docker-compose up -d
```

## 📝 Comandos Útiles

### Frontend

```bash
npm run dev          # Desarrollo
npm run build        # Build producción
npm run preview      # Preview
npm run lint         # Linter
npm run type-check   # TypeScript check
npm run test         # Pruebas
```

### Backend

```bash
uvicorn main:app --reload              # Desarrollo
python -m pytest                        # Pruebas
python -m pytest --cov                  # Coverage
black .                                 # Formatear
ruff check . --fix                      # Linter
```

## 🔄 Flujo de Desarrollo

1. Crear rama feature: `git checkout -b feature/nombre`
2. Hacer cambios
3. Ejecutar pruebas y linter
4. Crear PR con descripción clara
5. Revisión de código
6. Merge a main

## 🐛 Reportar Problemas

Crear un issue con:
- Descripción clara del problema
- Pasos para reproducir
- Ambiente (SO, navegador, versiones)
- Logs o capturas de pantalla

## 📄 Licencia

[Especificar licencia]

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor revisar las guías de contribución.

## 📞 Soporte

Para soporte técnico, contactar a:
- Email: [correo-soporte]
- Slack: [canal-soporte]

---

**Versión:** 1.0.0  
**Última actualización:** 2026-08-06