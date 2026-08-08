from fastapi import APIRouter, HTTPException, status, Depends
from schemas import DashboardSummary, PopulationStats, IncomeStats, HousingStats, NeedStats
from services import DashboardService
from auth import get_user_profile
import logging
from typing import List

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
async def get_dashboard_summary(profile = Depends(get_user_profile)):
    """
    Obtiene el resumen del dashboard.
    """
    try:
        summary = await DashboardService.get_summary()
        return summary
    except Exception as e:
        logger.error(f"Dashboard summary error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener resumen"
        )


@router.get("/population", response_model=List[PopulationStats])
async def get_population_stats(profile = Depends(get_user_profile)):
    """
    Obtiene estadísticas de población por grupo.
    """
    try:
        stats = await DashboardService.get_population_stats()
        return stats
    except Exception as e:
        logger.error(f"Population stats error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener estadísticas de población"
        )


@router.get("/income", response_model=List[IncomeStats])
async def get_income_stats(profile = Depends(get_user_profile)):
    """
    Obtiene estadísticas de ingresos.
    """
    try:
        stats = await DashboardService.get_income_stats()
        return stats
    except Exception as e:
        logger.error(f"Income stats error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener estadísticas de ingresos"
        )


@router.get("/housing", response_model=List[HousingStats])
async def get_housing_stats(profile = Depends(get_user_profile)):
    """
    Obtiene estadísticas de vivienda.
    """
    try:
        stats = await DashboardService.get_housing_stats()
        return stats
    except Exception as e:
        logger.error(f"Housing stats error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener estadísticas de vivienda"
        )


@router.get("/needs", response_model=List[NeedStats])
async def get_needs_stats(profile = Depends(get_user_profile)):
    """
    Obtiene las necesidades más frecuentes.
    """
    try:
        stats = await DashboardService.get_needs_stats()
        return stats
    except Exception as e:
        logger.error(f"Needs stats error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al obtener estadísticas de necesidades"
        )
