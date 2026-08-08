from pydantic import BaseModel, Field, validator
from typing import Optional, List
from datetime import datetime
from enum import Enum


class RoleEnum(str, Enum):
    admin = "admin"
    surveyor = "surveyor"
    analyst = "analyst"


class UserProfile(BaseModel):
    id: str
    email: str
    full_name: Optional[str] = None
    role: RoleEnum
    created_at: datetime


class Territory(BaseModel):
    id: Optional[str] = None
    department: str
    municipality: str
    commune: str
    neighborhood: str
    created_at: Optional[datetime] = None


class PopulationGroupData(BaseModel):
    id: Optional[str] = None
    name: str
    is_present: bool
    people_count: int = 0

    @validator('people_count')
    def validate_people_count(cls, v, values):
        if 'is_present' in values and not values['is_present'] and v != 0:
            raise ValueError('people_count must be 0 when is_present is False')
        if v < 0:
            raise ValueError('people_count cannot be negative')
        return v


class ServiceData(BaseModel):
    id: Optional[str] = None
    name: str
    has_service: bool


class HealthInfo(BaseModel):
    all_affiliated: bool
    regime: str
    has_chronic_disease: bool
    chronic_disease_detail: Optional[str] = None


class EducationInfo(BaseModel):
    all_attending: bool
    attendance_reason: Optional[str] = None


class HousingInfo(BaseModel):
    type: str
    tenure: str
    state: str


class NeedData(BaseModel):
    id: Optional[str] = None
    name: str
    selected: bool


class StrengthData(BaseModel):
    id: Optional[str] = None
    name: str
    selected: bool


class ProblemData(BaseModel):
    id: Optional[str] = None
    problem: str
    affected_population: str
    priority: str


class InfrastructureData(BaseModel):
    id: Optional[str] = None
    name: str
    exists: bool
    state: Optional[str] = None


class DevelopmentPriority(BaseModel):
    id: Optional[str] = None
    priority_order: int
    need: str
    justification: str


class SurveyCreate(BaseModel):
    territory_id: Optional[str]

    # Step 1
    department: str
    municipality: str
    commune: str
    neighborhood: str
    community_organization: str
    application_date: str
    surveyor_position: str

    # Step 2
    household_head_name: str
    address: str
    phone: Optional[str] = None
    household_size: int

    # Steps combined as JSON
    population_groups: List[PopulationGroupData]
    education_level: str
    employment_status: str
    monthly_income: str

    services: List[ServiceData]
    health_info: HealthInfo
    education_info: EducationInfo
    housing_info: HousingInfo

    needs: List[NeedData]
    strengths: List[StrengthData]

    public_services: List[dict]  # Service | Bueno | Regular | Malo | No existe
    problems: List[ProblemData]
    infrastructure: List[InfrastructureData]

    proposals: str
    priorities: List[DevelopmentPriority]

    observations: Optional[str] = None
    interviewee_name: str
    surveyor_name: str
    validation_date: str

    status: str = "draft"


class Survey(SurveyCreate):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime


class DashboardSummary(BaseModel):
    total_households: int
    total_people: int
    average_household_size: float
    completed_surveys: int
    draft_surveys: int
    low_income_households: int
    without_full_health_coverage: int
    bad_housing_households: int
    without_internet: int


class PopulationStats(BaseModel):
    group_name: str
    total: int


class IncomeStats(BaseModel):
    range: str
    count: int


class HousingStats(BaseModel):
    state: str
    count: int


class NeedStats(BaseModel):
    need: str
    count: int
