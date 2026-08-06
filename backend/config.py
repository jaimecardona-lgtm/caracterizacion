from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    # Supabase Configuration
    supabase_url: str
    supabase_service_role_key: str

    # JWT Configuration
    secret_key: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # Environment
    environment: str = "development"
    debug: bool = True

    # CORS
    cors_origins: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    # Pagination
    default_page_size: int = 20
    max_page_size: int = 100

    # Storage
    storage_bucket_signatures: str = "signatures"
    storage_bucket_reports: str = "reports"

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings(
    supabase_url=os.getenv("BACKEND_SUPABASE_URL", ""),
    supabase_service_role_key=os.getenv("BACKEND_SUPABASE_SERVICE_ROLE_KEY", ""),
    secret_key=os.getenv("SECRET_KEY", "your-secret-key-change-this"),
)
