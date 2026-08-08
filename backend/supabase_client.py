from supabase import create_client, Client
from config import settings

_supabase_instance: Client = None

def get_supabase() -> Client:
    global _supabase_instance
    if _supabase_instance is None:
        _supabase_instance = create_client(
            settings.supabase_url,
            settings.supabase_service_role_key
        )
    return _supabase_instance

# Para compatibilidad con imports existentes
try:
    supabase = get_supabase()
except Exception:
    supabase = None
