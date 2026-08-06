# API Reference

## Base URL

Development: `http://localhost:8000`
Production: `https://api.caracterizacion.example.com`

## Authentication

Todos los endpoints (excepto `/login`) requieren un JWT token válido de Supabase en el header:

```
Authorization: Bearer <token>
```

## Health & Info

### GET /api/health

Verificar el estado de la API.

**Response:**
```json
{
  "status": "healthy",
  "environment": "development",
  "version": "1.0.0"
}
```

### GET /api/me

Obtener información del usuario autenticado.

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "role": "admin"
}
```

## Territories

### GET /api/territories

Listar territorios.

**Query Parameters:**
- `page`: Número de página (default: 1)
- `page_size`: Elementos por página (default: 20)
- `search`: Búsqueda por nombre

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Comuna 1",
      "department": "Medellín",
      "municipality": "Medellín",
      "created_at": "2026-08-06T00:00:00Z"
    }
  ],
  "total": 50,
  "page": 1,
  "page_size": 20
}
```

### POST /api/territories

Crear nuevo territorio (solo admin).

**Body:**
```json
{
  "name": "Comuna 1",
  "department": "Medellín",
  "municipality": "Medellín",
  "commune": "1",
  "neighborhood": "Barrio 1",
  "description": "Descripción"
}
```

### PUT /api/territories/{id}

Actualizar territorio (solo admin).

### GET /api/territories/{id}

Obtener territorio específico.

## Surveys

### GET /api/surveys

Listar encuestas.

**Query Parameters:**
- `territory_id`: Filtrar por territorio
- `status`: draft, completed, reviewed, cancelled
- `surveyor_id`: Filtrar por encuestador
- `start_date`: Fecha inicial
- `end_date`: Fecha final
- `page`: Número de página
- `page_size`: Elementos por página

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "territory_id": "uuid",
      "surveyor_id": "uuid",
      "household_head_name": "Juan Pérez",
      "status": "draft",
      "created_at": "2026-08-06T00:00:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "page_size": 20
}
```

### POST /api/surveys

Crear nueva encuesta.

**Body:**
```json
{
  "territory_id": "uuid",
  "household_head_name": "Juan Pérez",
  "household_address": "Calle 1 #2-3",
  "household_phone": "3001234567",
  "household_size": 4
}
```

### GET /api/surveys/{id}

Obtener encuesta específica.

### PUT /api/surveys/{id}

Actualizar encuesta (solo borrador).

**Body:** Datos de la encuesta a actualizar

### POST /api/surveys/{id}/complete

Marcar como completa.

### POST /api/surveys/{id}/review

Revisar encuesta (solo admin).

**Body:**
```json
{
  "status": "reviewed",
  "observations": "Encuesta válida"
}
```

### POST /api/surveys/{id}/cancel

Cancelar encuesta (solo admin).

**Body:**
```json
{
  "reason": "Motivo de cancelación"
}
```

## Dashboard

### GET /api/dashboard/summary

Obtener resumen de indicadores principales.

**Response:**
```json
{
  "total_households": 100,
  "total_persons": 450,
  "avg_household_size": 4.5,
  "completed_surveys": 80,
  "pending_surveys": 20,
  "households_low_income": 45,
  "households_no_health_coverage": 12,
  "households_bad_housing": 25,
  "households_no_internet": 60,
  "households_disability": 15,
  "households_armed_conflict_victims": 8,
  "households_children_out_school": 5
}
```

### GET /api/dashboard/population

Estadísticas de población por ciclo de vida.

### GET /api/dashboard/services

Cobertura de servicios básicos.

### GET /api/dashboard/needs

Necesidades más frecuentes.

### GET /api/dashboard/housing

Información sobre vivienda.

### GET /api/dashboard/infrastructure

Disponibilidad de infraestructura.

### GET /api/dashboard/problems

Problemáticas territoriales.

### GET /api/dashboard/trends

Tendencias por mes/año.

## Reports

### GET /api/reports/excel

Descargar reporte en Excel.

**Query Parameters:**
- `territory_id`: Filtro de territorio
- `start_date`: Fecha inicial
- `end_date`: Fecha final
- `status`: Estado de encuesta

**Response:** Archivo XLSX

### GET /api/reports/pdf

Descargar reporte en PDF.

**Query Parameters:**
- `territory_id`: Filtro de territorio
- `start_date`: Fecha inicial
- `end_date`: Fecha final

**Response:** Archivo PDF

## Error Handling

### Error Response

```json
{
  "detail": "Descripción del error",
  "status_code": 400,
  "error_code": "VALIDATION_ERROR"
}
```

### Common Status Codes

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado
- `400 Bad Request`: Validación fallida
- `401 Unauthorized`: No autenticado
- `403 Forbidden`: Sin permiso
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Rate Limiting

No implementado en desarrollo. En producción se implementará.

## Pagination

La mayoría de endpoints usan paginación:

```json
{
  "data": [...],
  "total": 100,
  "page": 1,
  "page_size": 20
}
```

## Filters

Los filtros más comunes son:

- `territory_id`: UUID del territorio
- `start_date`: Fecha en formato ISO8601
- `end_date`: Fecha en formato ISO8601
- `surveyor_id`: UUID del encuestador
- `status`: Estado de la encuesta
