from fastapi import APIRouter, HTTPException, status, Depends
from supabase_client import supabase
from schemas import UserProfile
from auth import get_user_profile
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["auth"])


@router.post("/auth/signup")
async def signup(email: str, password: str, full_name: str):
    """
    Registra un nuevo usuario.
    """
    try:
        response = supabase.auth.sign_up({
            "email": email,
            "password": password
        })

        user_id = response.user.id

        supabase.table("profiles").insert({
            "id": user_id,
            "email": email,
            "full_name": full_name,
            "role": "surveyor",
        }).execute()

        return {
            "user": {
                "id": user_id,
                "email": email,
                "full_name": full_name,
            }
        }
    except Exception as e:
        logger.error(f"Signup error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Error en el registro"
        )


@router.post("/auth/login")
async def login(email: str, password: str):
    """
    Inicia sesión con email y contraseña.
    Retorna token de acceso.
    """
    try:
        response = supabase.auth.sign_in_with_password({
            "email": email,
            "password": password
        })

        profile = supabase.table("profiles").select("*").eq("id", response.user.id).single().execute()

        return {
            "access_token": response.session.access_token,
            "user": {
                "id": response.user.id,
                "email": response.user.email,
                "full_name": profile.data.get("full_name"),
                "role": profile.data.get("role"),
            }
        }
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas"
        )


@router.get("/me")
async def get_current_user(profile = Depends(get_user_profile)):
    """
    Obtiene el perfil del usuario actual.
    Requiere autenticación.
    """
    return profile
