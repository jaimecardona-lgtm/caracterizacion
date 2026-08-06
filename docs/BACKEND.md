# Backend Setup

## Requisitos

- Python 3.12 o superior
- pip o pipenv
- PostgreSQL 15 (para desarrollo local)

## Instalación

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

## Desarrollo

```bash
uvicorn main:app --reload
```

La aplicación estará disponible en `http://localhost:8000`

### Documentación interactiva

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Testing

```bash
pytest                          # Ejecutar todas las pruebas
pytest --cov                    # Con cobertura
pytest -v                       # Modo verbose
pytest tests/test_main.py       # Archivo específico
pytest tests/test_main.py::TestHealth  # Clase específica
```

## Linting y Formateo

```bash
black .                         # Formatear código
ruff check . --fix              # Linting
black --check .                 # Verificar formato
```

## Variables de Entorno

Crear `.env` basado en `.env.example`:

```
BACKEND_SUPABASE_URL=https://your-project.supabase.co
BACKEND_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ENVIRONMENT=development
DEBUG=true
```

## Estructura del Proyecto

```
backend/
├── main.py                 # Aplicación principal
├── config.py               # Configuración
├── requirements.txt        # Dependencias
├── pytest.ini              # Configuración de pytest
├── Dockerfile              # Dockerfile
├── .env.example            # Variables de entorno
├── app/
│   ├── __init__.py
│   ├── api/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── surveys.py
│   │   ├── territories.py
│   │   ├── dashboard.py
│   │   └── reports.py
│   ├── models/
│   │   ├── __init__.py
│   │   ├── survey.py
│   │   ├── territory.py
│   │   └── user.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── survey.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── supabase_service.py
│   │   ├── report_service.py
│   │   └── analytics_service.py
│   └── utils/
│       ├── __init__.py
│       ├── auth.py
│       ├── errors.py
│       └── validators.py
└── tests/
    ├── __init__.py
    ├── test_main.py
    ├── test_auth.py
    └── test_surveys.py
```

## API Endpoints

### Salud
- `GET /api/health` - Verificar salud de la API
- `GET /` - Información de la API

### Autenticación
- `GET /api/me` - Usuario actual

## Deployment

El proyecto se puede deployar en:
- Heroku
- Railway
- Render
- AWS ECS
- Docker

## Desarrollo

1. **Crear modelos** en `app/models/`
2. **Definir esquemas** en `app/schemas/`
3. **Crear servicios** en `app/services/`
4. **Implementar endpoints** en `app/api/`
5. **Escribir pruebas** en `tests/`
