from supabase import create_client, Client
from config import settings
import logging

logger = logging.getLogger(__name__)


def get_supabase_auth() -> Client:
    """
    Cliente público para autenticación de usuarios.
    Usa la clave anon/publishable.
    Se crea uno nuevo para evitar compartir sesiones entre usuarios.
    """
    return create_client(
        settings.backend_supabase_url,
        settings.backend_supabase_anon_key,
    )


try:
    supabase_admin: Client = create_client(
        settings.backend_supabase_url,
        settings.backend_supabase_service_role_key,
    )
except Exception as e:
    logger.error(f"Failed to initialize admin Supabase client: {str(e)}")
    supabase_admin = None
