# Architecture Decision Records

## ADR-001: Monorepo vs Multi-repo

**Date:** 2026-08-06

**Status:** Accepted

**Context:** 
Necesitamos definir si usar un monorepo o múltiples repositorios para frontend, backend y database.

**Decision:**
Usar monorepo con estructura clara de directorios:
- `frontend/`
- `backend/`
- `supabase/`

**Rationale:**
- Facilita la coordinación entre equipos
- Simplifica el CI/CD
- Las dependencias y cambios son más claros
- Más fácil gestionar versiones juntas

**Consequences:**
- Requiere disciplina en la estructura
- Los cambios afectan múltiples servicios
- +


## ADR-002: Supabase como Backend-as-a-Service

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos elegir la solución de base de datos y autenticación.

**Decision:**
Usar Supabase PostgreSQL + Supabase Auth para:
- Base de datos
- Autenticación
- Almacenamiento

**Rationale:**
- PostgreSQL es robusto y maduro
- Supabase Auth basado en JWT
- Row Level Security para autorización
- Storage para archivos (firmas, reportes)
- API REST automática
- Bajo costo inicial

**Consequences:**
- Dependencia del proveedor
- Migraciones específicas de Supabase
- RLS require curva de aprendizaje


## ADR-003: FastAPI para Backend

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos un framework web Python moderno.

**Decision:**
Usar FastAPI para el backend.

**Rationale:**
- Alto rendimiento (async/await)
- Validación automática con Pydantic
- OpenAPI/Swagger automático
- Ideal para APIs REST
- Comunidad activa

**Consequences:**
- Requiere Python 3.12+
- Ecosistema más pequeño que Django
- Menos documentación que Django


## ADR-004: React + TypeScript para Frontend

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos un framework UI moderno y tipado.

**Decision:**
Usar React 18 + TypeScript + Vite.

**Rationale:**
- React es el estándar de la industria
- TypeScript previene muchos bugs
- Vite es más rápido que webpack
- Amplio ecosistema de librerías
- Comunidad muy activa

**Consequences:**
- Curva de aprendizaje para nuevos devs
- Tamaño del bundle puede ser grande
- Requiere herramientas adicionales


## ADR-005: Tailwind CSS para Estilos

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos una solución escalable para estilos CSS.

**Decision:**
Usar Tailwind CSS.

**Rationale:**
- Utility-first approach es productivo
- Fácil personalización
- Baja overhead de CSS no usado con PurgeCSS
- Comunidad activa
- Documentación excelente

**Consequences:**
- Markup con muchas clases
- Requiere aprendizaje inicial
- Desviación de CSS tradicional


## ADR-006: Row Level Security para Autorización

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos garantizar que los usuarios solo vean sus datos.

**Decision:**
Implementar RLS en todas las tablas de Supabase.

**Rationale:**
- Seguridad en la base de datos
- No depende solo del backend
- Escalable
- Fácil de auditar

**Consequences:**
- Requiere conocimiento de SQL
- Más lógica de negocios en la BD
- Puede ser difícil de debuggear


## ADR-007: Validación en Frontend y Backend

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Dónde validar datos de entrada.

**Decision:**
Validación dual: React Hook Form + Zod en frontend, Pydantic en backend.

**Rationale:**
- UX mejorada (feedback inmediato)
- Seguridad (no confiar en cliente)
- Menos errores de red
- Consistencia en ambos lados

**Consequences:**
- Lógica de validación duplicada
- Cambios requieren sync en ambos lados
- Mantenimiento más complejo


## ADR-008: Archivos en Supabase Storage

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Dónde almacenar firmas, reportes y archivos.

**Decision:**
Usar Supabase Storage con URLs firmadas.

**Rationale:**
- Integrado con Supabase Auth
- Fácil control de permisos
- URLs firmadas por tiempo
- No requiere servidor dedicado
- Escalable

**Consequences:**
- Dependencia de Supabase Storage
- Límites de tamaño de archivo
- Latencia según región


## ADR-009: Reportes con ReportLab (PDF) y OpenPyXL (Excel)

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos generar reportes en Excel y PDF.

**Decision:**
- ReportLab para PDF
- OpenPyXL para Excel

**Rationale:**
- ReportLab es maduro y flexible
- OpenPyXL es estándar de facto en Python
- Ambos bien documentados
- Bajo overhead

**Consequences:**
- PDF requiere más código custom
- OpenPyXL tiene curva de aprendizaje
- Requiere procesamiento en backend


## ADR-010: Docker para Reproducibilidad

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos que el desarrollo sea reproducible.

**Decision:**
Usar Docker y docker-compose.

**Rationale:**
- Mismo ambiente dev/prod
- Fácil onboarding
- CI/CD simplificado
- Escalable

**Consequences:**
- Overhead de herramientas
- Requiere aprendizaje Docker
- Debugging más complejo


## ADR-011: Testing con pytest y Vitest

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
Necesitamos infraestructura de testing.

**Decision:**
- pytest para backend
- Vitest para frontend

**Rationale:**
- pytest es estándar de Python
- Vitest es más rápido que Jest
- Ambos con buena documentación
- Integración con TypeScript en Vitest

**Consequences:**
- Setup adicional
- Requiere disciplina
- Curva de aprendizaje


## ADR-012: Pagination por Defecto

**Date:** 2026-08-06

**Status:** Accepted

**Context:**
El sistema puede tener muchas encuestas.

**Decision:**
Implementar paginación con límite por defecto de 20, máximo 100.

**Rationale:**
- Performance en frontend
- Reduce carga en BD
- UX más ágil
- Evita timeouts

**Consequences:**
- Frontend debe manejar paginación
- API más compleja
- Usuario debe navegar
