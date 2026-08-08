from fastapi import Depends, HTTPException, status, Request
from supabase_client import supabase_admin
import logging

logger = logging.getLogger(__name__)


async def get_current_user(request: Request):
    """
    Verifica el token JWT con Supabase y retorna el usuario actual.
    """
    auth_header = request.headers.get("authorization")
    if not auth_header:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No autorizado"
        )

    try:
        # Extract token from "Bearer <token>"
        token = auth_header.replace("Bearer ", "")
        user = supabase_admin.auth.get_user(token)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token inválido"
            )
        return user
    except Exception as e:
        logger.error(f"Auth error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No autorizado"
        )


async def get_user_profile(user = Depends(get_current_user)):
    """
    Obtiene el perfil del usuario desde la tabla public.profiles.
    """
    try:
        response = supabase_admin.table("profiles").select("*").eq("id", user.user.id).single().execute()
        return response.data
    except Exception as e:
        logger.error(f"Profile error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Perfil no encontrado"
        )
