export type Role = 'admin' | 'surveyor' | 'analyst';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  role: Role;
  created_at: string;
}

export interface Territory {
  id: string;
  department: string;
  municipality: string;
  commune: string;
  neighborhood: string;
  created_at: string;
}

export interface PopulationGroup {
  id?: string;
  name: string;
  is_present: boolean;
  people_count: number;
}

export interface Service {
  id?: string;
  name: string;
  has_service: boolean;
}

export interface HealthInfo {
  all_affiliated: boolean;
  regime: string;
  has_chronic_disease: boolean;
  chronic_disease_detail: string | null;
}

export interface EducationInfo {
  all_attending: boolean;
  attendance_reason: string | null;
}

export interface HousingInfo {
  type: string;
  tenure: string;
  state: string;
}

export interface Need {
  id?: string;
  name: string;
  selected: boolean;
}

export interface Strength {
  id?: string;
  name: string;
  selected: boolean;
}

export interface Problem {
  id?: string;
  problem: string;
  affected_population: string;
  priority: string;
}

export interface Infrastructure {
  id?: string;
  name: string;
  exists: boolean;
  state: string | null;
}

export interface DevelopmentPriority {
  id?: string;
  priority_order: number;
  need: string;
  justification: string;
}

export interface Survey {
  id: string;
  user_id: string;
  territory_id: string;
  household_head_name: string;
  address: string;
  phone: string | null;
  household_size: number;
  application_date: string;
  surveyor_position: string;
  community_organization: string;
  education_level: string;
  employment_status: string;
  monthly_income: string;
  health_info: HealthInfo;
  education_info: EducationInfo;
  housing_info: HousingInfo;
  public_services: any[];
  proposals: string;
  observations: string | null;
  interviewee_name: string;
  surveyor_name: string;
  validation_date: string;
  status: 'draft' | 'completed' | 'reviewed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface DashboardSummary {
  total_households: number;
  total_people: number;
  average_household_size: number;
  completed_surveys: number;
  draft_surveys: number;
  low_income_households: number;
  without_full_health_coverage: number;
  bad_housing_households: number;
  without_internet: number;
}

export interface PopulationStats {
  group_name: string;
  total: number;
}

export interface IncomeStats {
  range: string;
  count: number;
}

export interface HousingStats {
  state: string;
  count: number;
}

export interface NeedStats {
  need: string;
  count: number;
}
