export interface PopulationGroupForm {
  name: string;
  is_present: boolean;
  people_count: number;
}

export interface ServiceForm {
  name: string;
  has_service: boolean;
}

export interface NeedForm {
  name: string;
  selected: boolean;
}

export interface StrengthForm {
  name: string;
  selected: boolean;
}

export interface ProblemForm {
  problem: string;
  affected_population: string;
  priority: string;
}

export interface InfrastructureForm {
  name: string;
  exists: boolean;
  state: string;
}

export interface PriorityForm {
  priority_order: number;
  need: string;
  justification: string;
}

export interface PublicServiceForm {
  service: string;
  state: string;
}

export interface HealthInfoForm {
  all_affiliated: boolean;
  regime: string;
  has_chronic_disease: boolean;
  chronic_disease_detail: string;
}

export interface EducationInfoForm {
  all_attending: boolean;
  attendance_reason: string;
}

export interface HousingInfoForm {
  type: string;
  tenure: string;
  state: string;
}

export interface SurveyFormData {
  // Step 1
  department: string;
  municipality: string;
  commune: string;
  neighborhood: string;
  community_organization: string;
  application_date: string;
  surveyor_position: string;

  // Step 2
  household_head_name: string;
  address: string;
  phone: string;
  household_size: number;

  // Step 3
  population_groups: PopulationGroupForm[];
  education_level: string;
  employment_status: string;
  monthly_income: string;

  // Step 4-5
  services: ServiceForm[];

  // Step 6
  health_info: HealthInfoForm;

  // Step 7
  education_info: EducationInfoForm;

  // Step 8
  housing_info: HousingInfoForm;

  // Step 9
  needs: NeedForm[];

  // Step 10
  strengths: StrengthForm[];

  // Step 11
  public_services: PublicServiceForm[];

  // Step 12
  problems: ProblemForm[];

  // Step 13
  infrastructure: InfrastructureForm[];

  // Step 14
  proposals: string;

  // Step 15
  priorities: PriorityForm[];

  // Step 16
  observations: string;
  interviewee_name: string;
  surveyor_name: string;
  validation_date: string;
}

export interface StepComponentProps {
  formData: SurveyFormData;
  handleChange?: (field: string, value: unknown) => void;
  handleNestedChange?: (field: string, subfield: string, value: unknown) => void;
  handleArrayChange?: (field: string, index: number, subfield: string, value: unknown) => void;
  handleAddProblem?: () => void;
  handleRemoveProblem?: (index: number) => void;
}
