from fastapi import APIRouter, HTTPException, status, Depends, Query
from schemas import SurveyCreate, Survey
from services import SurveyService
from auth import get_user_profile
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["surveys"])


@router.post("/surveys", response_model=dict)
async def create_survey(
    survey_data: SurveyCreate,
    profile = Depends(get_user_profile)
):
    """
    Crea una nueva encuesta.
    """
    try:
        result = await SurveyService.create_survey(profile["id"], survey_data)
        return result
    except Exception as e:
        logger.error(f"Survey creation error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al crear la encuesta"
        )


@router.get("/surveys")
async def list_surveys(
    status_filter: str = Query(None),
    profile = Depends(get_user_profile)
):
    """
    Lista las encuestas del usuario actual.
    Los admins pueden ver todas; los otros solo las propias.
    """
    try:
        user_id = profile["id"] if profile["role"] != "admin" else None
        surveys = await SurveyService.get_surveys(user_id=user_id, status=status_filter)
        return surveys
    except Exception as e:
        logger.error(f"Surveys list error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener encuestas"
        )


@router.get("/surveys/{survey_id}")
async def get_survey(
    survey_id: str,
    profile = Depends(get_user_profile)
):
    """
    Obtiene una encuesta por ID.
    Los usuarios pueden ver solo sus propias encuestas; los admins ven todas.
    """
    try:
        user_id = profile["id"] if profile["role"] != "admin" else None
        survey = await SurveyService.get_survey(survey_id, user_id=user_id)

        if not survey:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Encuesta no encontrada"
            )
        return survey
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Survey fetch error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener encuesta"
        )


@router.put("/surveys/{survey_id}")
async def update_survey(
    survey_id: str,
    survey_data: SurveyCreate,
    profile = Depends(get_user_profile)
):
    """
    Actualiza una encuesta (solo si está en borrador).
    """
    try:
        existing = await SurveyService.get_survey(survey_id, user_id=profile["id"])
        if not existing:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Encuesta no encontrada"
            )

        if existing.get("status") != "draft":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Solo se pueden editar encuestas en borrador"
            )

        result = await SurveyService.update_survey(survey_id, survey_data)
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Survey update error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al actualizar encuesta"
        )


@router.post("/surveys/{survey_id}/complete")
async def complete_survey(
    survey_id: str,
    profile = Depends(get_user_profile)
):
    """
    Marca una encuesta como completada.
    """
    try:
        existing = await SurveyService.get_survey(survey_id, user_id=profile["id"])
        if not existing:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Encuesta no encontrada"
            )

        result = await SurveyService.complete_survey(survey_id)
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Survey completion error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al completar encuesta"
        )
