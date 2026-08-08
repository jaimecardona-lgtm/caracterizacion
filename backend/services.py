from supabase_client import supabase_admin
from schemas import SurveyCreate, PopulationStats, IncomeStats, HousingStats, NeedStats
from typing import List, Optional
import logging
import json

logger = logging.getLogger(__name__)


class TerritoryService:
    @staticmethod
    async def get_or_create_territory(
        department: str,
        municipality: str,
        commune: str,
        neighborhood: str
    ):
        """
        Obtiene o crea un territorio basado en los parámetros.
        """
        try:
            response = supabase_admin.table("territories").select("*").eq(
                "department", department
            ).eq(
                "municipality", municipality
            ).eq(
                "commune", commune
            ).eq(
                "neighborhood", neighborhood
            ).execute()

            if response.data:
                return response.data[0]["id"]

            insert_response = supabase_admin.table("territories").insert({
                "department": department,
                "municipality": municipality,
                "commune": commune,
                "neighborhood": neighborhood,
            }).execute()

            return insert_response.data[0]["id"]
        except Exception as e:
            logger.error(f"Territory error: {str(e)}")
            raise


class SurveyService:
    @staticmethod
    async def create_survey(user_id: str, survey_data: SurveyCreate):
        """
        Crea una encuesta completa con todas sus relaciones.
        """
        try:
            territory_id = await TerritoryService.get_or_create_territory(
                survey_data.department,
                survey_data.municipality,
                survey_data.commune,
                survey_data.neighborhood
            )

            survey_insert = {
                "user_id": user_id,
                "territory_id": territory_id,
                "household_head_name": survey_data.household_head_name,
                "address": survey_data.address,
                "phone": survey_data.phone,
                "household_size": survey_data.household_size,
                "application_date": survey_data.application_date,
                "surveyor_position": survey_data.surveyor_position,
                "community_organization": survey_data.community_organization,
                "education_level": survey_data.education_level,
                "employment_status": survey_data.employment_status,
                "monthly_income": survey_data.monthly_income,
                "health_info": survey_data.health_info.dict(),
                "education_info": survey_data.education_info.dict(),
                "housing_info": survey_data.housing_info.dict(),
                "public_services": survey_data.public_services,
                "proposals": survey_data.proposals,
                "observations": survey_data.observations,
                "interviewee_name": survey_data.interviewee_name,
                "surveyor_name": survey_data.surveyor_name,
                "validation_date": survey_data.validation_date,
                "status": survey_data.status,
            }

            response = supabase_admin.table("surveys").insert(survey_insert).execute()
            survey_id = response.data[0]["id"]

            # Insert population groups
            for group in survey_data.population_groups:
                supabase_admin.table("survey_population_groups").insert({
                    "survey_id": survey_id,
                    "population_group": group.name,
                    "is_present": group.is_present,
                    "people_count": group.people_count,
                }).execute()

            # Insert services
            for service in survey_data.services:
                supabase_admin.table("survey_services").insert({
                    "survey_id": survey_id,
                    "service_name": service.name,
                    "has_service": service.has_service,
                }).execute()

            # Insert needs
            for need in survey_data.needs:
                if need.selected:
                    supabase_admin.table("survey_needs").insert({
                        "survey_id": survey_id,
                        "need_name": need.name,
                    }).execute()

            # Insert strengths
            for strength in survey_data.strengths:
                if strength.selected:
                    supabase_admin.table("survey_strengths").insert({
                        "survey_id": survey_id,
                        "strength_name": strength.name,
                    }).execute()

            # Insert problems
            for problem in survey_data.problems:
                supabase_admin.table("territorial_problems").insert({
                    "survey_id": survey_id,
                    "problem": problem.problem,
                    "affected_population": problem.affected_population,
                    "priority": problem.priority,
                }).execute()

            # Insert infrastructure
            for infra in survey_data.infrastructure:
                supabase_admin.table("survey_infrastructure").insert({
                    "survey_id": survey_id,
                    "infrastructure_name": infra.name,
                    "exists": infra.exists,
                    "state": infra.state,
                }).execute()

            # Insert priorities
            for priority in survey_data.priorities:
                supabase_admin.table("development_priorities").insert({
                    "survey_id": survey_id,
                    "priority_order": priority.priority_order,
                    "need": priority.need,
                    "justification": priority.justification,
                }).execute()

            return response.data[0]
        except Exception as e:
            logger.error(f"Survey creation error: {str(e)}")
            raise

    @staticmethod
    async def get_survey(survey_id: str, user_id: Optional[str] = None):
        """
        Obtiene una encuesta por ID.
        Si user_id se proporciona, verifica que pertenezca al usuario.
        """
        try:
            query = supabase_admin.table("surveys").select("*").eq("id", survey_id)
            if user_id:
                query = query.eq("user_id", user_id)

            response = query.execute()
            return response.data[0] if response.data else None
        except Exception as e:
            logger.error(f"Survey fetch error: {str(e)}")
            raise

    @staticmethod
    async def get_surveys(user_id: Optional[str] = None, status: Optional[str] = None):
        """
        Lista encuestas del usuario o todas si es admin.
        """
        try:
            query = supabase_admin.table("surveys").select("*")
            if user_id:
                query = query.eq("user_id", user_id)
            if status:
                query = query.eq("status", status)

            response = query.order("created_at", desc=True).execute()
            return response.data
        except Exception as e:
            logger.error(f"Surveys fetch error: {str(e)}")
            raise

    @staticmethod
    async def update_survey(survey_id: str, survey_data: SurveyCreate):
        """
        Actualiza una encuesta (solo borradores).
        """
        try:
            response = supabase_admin.table("surveys").update(
                survey_data.dict(exclude_unset=True)
            ).eq("id", survey_id).execute()
            return response.data[0]
        except Exception as e:
            logger.error(f"Survey update error: {str(e)}")
            raise

    @staticmethod
    async def complete_survey(survey_id: str):
        """
        Marca una encuesta como completada.
        """
        try:
            response = supabase_admin.table("surveys").update({
                "status": "completed",
            }).eq("id", survey_id).execute()
            return response.data[0]
        except Exception as e:
            logger.error(f"Survey completion error: {str(e)}")
            raise


class DashboardService:
    @staticmethod
    async def get_summary():
        """
        Obtiene un resumen de las estadísticas principales.
        """
        try:
            surveys_response = supabase_admin.table("surveys").select("*").execute()
            surveys = surveys_response.data

            if not surveys:
                return {
                    "total_households": 0,
                    "total_people": 0,
                    "average_household_size": 0,
                    "completed_surveys": 0,
                    "draft_surveys": 0,
                    "low_income_households": 0,
                    "without_full_health_coverage": 0,
                    "bad_housing_households": 0,
                    "without_internet": 0,
                }

            total_households = len(surveys)
            completed = sum(1 for s in surveys if s.get("status") == "completed")
            draft = sum(1 for s in surveys if s.get("status") == "draft")

            total_people = sum(s.get("household_size", 0) for s in surveys)
            avg_household = total_people / total_households if total_households > 0 else 0

            low_income = sum(1 for s in surveys if s.get("monthly_income") in [
                "Menos de 1 salario mínimo",
                "Entre 1 y 2"
            ])

            without_health = sum(1 for s in surveys if not s.get("health_info", {}).get("all_affiliated", True))
            bad_housing = sum(1 for s in surveys if s.get("housing_info", {}).get("state") == "Malo")

            without_internet = sum(1 for s in surveys if not any(
                srv.get("name") == "Internet" and srv.get("has_service")
                for srv in (s.get("services", []) if isinstance(s.get("services"), list) else [])
            ))

            return {
                "total_households": total_households,
                "total_people": total_people,
                "average_household_size": round(avg_household, 2),
                "completed_surveys": completed,
                "draft_surveys": draft,
                "low_income_households": low_income,
                "without_full_health_coverage": without_health,
                "bad_housing_households": bad_housing,
                "without_internet": without_internet,
            }
        except Exception as e:
            logger.error(f"Dashboard summary error: {str(e)}")
            return {}

    @staticmethod
    async def get_population_stats():
        """
        Obtiene estadísticas de población por grupos.
        """
        try:
            response = supabase_admin.table("survey_population_groups").select("population_group,people_count").execute()
            groups = {}
            for item in response.data:
                group = item.get("population_group", "Unknown")
                count = item.get("people_count", 0)
                groups[group] = groups.get(group, 0) + count

            return [{"group_name": k, "total": v} for k, v in groups.items()]
        except Exception as e:
            logger.error(f"Population stats error: {str(e)}")
            return []

    @staticmethod
    async def get_income_stats():
        """
        Obtiene estadísticas de ingresos.
        """
        try:
            response = supabase_admin.table("surveys").select("monthly_income").execute()
            income_ranges = {}
            for item in response.data:
                income = item.get("monthly_income", "Unknown")
                income_ranges[income] = income_ranges.get(income, 0) + 1

            return [{"range": k, "count": v} for k, v in income_ranges.items()]
        except Exception as e:
            logger.error(f"Income stats error: {str(e)}")
            return []

    @staticmethod
    async def get_housing_stats():
        """
        Obtiene estadísticas del estado de vivienda.
        """
        try:
            response = supabase_admin.table("surveys").select("housing_info").execute()
            states = {}
            for item in response.data:
                housing = item.get("housing_info", {})
                if isinstance(housing, dict):
                    state = housing.get("state", "Unknown")
                states[state] = states.get(state, 0) + 1

            return [{"state": k, "count": v} for k, v in states.items()]
        except Exception as e:
            logger.error(f"Housing stats error: {str(e)}")
            return []

    @staticmethod
    async def get_needs_stats():
        """
        Obtiene las necesidades más frecuentes.
        """
        try:
            response = supabase_admin.table("survey_needs").select("need_name").execute()
            needs = {}
            for item in response.data:
                need = item.get("need_name", "Unknown")
                needs[need] = needs.get(need, 0) + 1

            return [{"need": k, "count": v} for k, v in sorted(needs.items(), key=lambda x: x[1], reverse=True)[:10]]
        except Exception as e:
            logger.error(f"Needs stats error: {str(e)}")
            return []
