# Frontend Setup

## Requisitos

- Node.js 18 o superior
- npm o yarn

## Instalación

```bash
cd frontend
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Build

```bash
npm run build
```

Los archivos compilados estarán en `dist/`

## Testing

```bash
npm run test
npm run test:ui
```

## Linting y Formateo

```bash
npm run lint
npm run format
npm run type-check
```

## Variables de Entorno

Crear `.env.local` basado en `.env.example`:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_BACKEND_URL=http://localhost:8000
```

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── pages/          # Componentes de página
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Librerías y utilidades
│   ├── services/       # Servicios (API calls)
│   ├── types/          # Tipos TypeScript
│   ├── utils/          # Funciones auxiliares
│   ├── App.tsx         # Componente raíz
│   ├── main.tsx        # Punto de entrada
│   └── index.css       # Estilos globales
├── public/             # Archivos estáticos
├── index.html          # HTML base
├── vite.config.ts      # Configuración de Vite
├── tsconfig.json       # Configuración de TypeScript
├── tailwind.config.js  # Configuración de Tailwind
└── package.json        # Dependencias
```

## Flujo de Desarrollo

1. **Crear componentes** en `src/components/`
2. **Crear páginas** en `src/pages/`
3. **Usar hooks personalizados** en `src/hooks/`
4. **Integrar con API** usando `src/services/`
5. **Definir tipos** en `src/types/`

## Deployment

El proyecto se puede deployar en:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Docker (ver Dockerfile)
