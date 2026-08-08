from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from config import settings
from routers_auth import router as auth_router
from routers_surveys import router as surveys_router
from routers_dashboard import router as dashboard_router
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info(f"Starting application in {settings.environment} mode")
    yield
    # Shutdown
    logger.info("Shutting down application")


app = FastAPI(
    title="Caracterización Territorial API",
    description="API para digitalización de fichas de caracterización territorial",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(surveys_router)
app.include_router(dashboard_router)


# Health check endpoint
@app.get("/api/health", tags=["Health"])
async def health_check():
    """
    Endpoint de verificación de salud de la aplicación.
    """
    return {
        "status": "ok",
        "service": "territorial-characterization-api",
        "version": "1.0.0",
    }


# Root endpoint
@app.get("/", tags=["Root"])
async def root():
    """
    Endpoint raíz de la API.
    """
    return {
        "message": "Bienvenido a la API de Caracterización Territorial",
        "docs": "/docs",
        "health": "/api/health",
    }


# Exception handlers
@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    logger.error(f"Unhandled exception: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Error interno del servidor"},
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.debug,
    )
