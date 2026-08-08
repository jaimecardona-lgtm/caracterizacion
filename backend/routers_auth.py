from fastapi import APIRouter, HTTPException, status, Depends
from pydantic import BaseModel
from supabase_client import get_supabase_auth, supabase_admin
from auth import get_current_user
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["auth"])


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/auth/login")
async def login(request: LoginRequest):
    """
    Inicia sesión con email y contraseña.
    Retorna token de acceso, refresh token y perfil del usuario.
    """
    try:
        # Cliente público exclusivamente para Auth de usuario
        supabase_auth = get_supabase_auth()

        response = supabase_auth.auth.sign_in_with_password({
            "email": request.email,
            "password": request.password,
        })

        if not response.user or not response.session:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Credenciales inválidas",
            )

        # Cliente administrativo exclusivamente para DB
        try:
            profile = (
                supabase_admin
                .table("profiles")
                .select("*")
                .eq("id", response.user.id)
                .single()
                .execute()
            )
            user_profile = profile.data

        except Exception:
            # Si no existe perfil, crear uno por defecto
            user_profile = {
                "id": response.user.id,
                "email": response.user.email,
                "full_name": response.user.user_metadata.get("full_name", ""),
                "role": "admin",
            }
            supabase_admin.table("profiles").insert(user_profile).execute()

        return {
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
            "user": {
                "id": response.user.id,
                "email": response.user.email,
                "full_name": user_profile.get("full_name"),
                "role": user_profile.get("role", "admin"),
            }
        }

    except HTTPException:
        raise

    except Exception as e:
        logger.exception("Login error")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas",
        )


@router.get("/me")
async def get_me(current_user = Depends(get_current_user)):
    """
    Obtiene el perfil del usuario actual.
    Requiere autenticación.
    """
    try:
        profile = (
            supabase_admin
            .table("profiles")
            .select("*")
            .eq("id", current_user.user.id)
            .single()
            .execute()
        )
        return profile.data
    except:
        return {
            "id": current_user.user.id,
            "email": current_user.user.email,
            "role": "admin"
        }
