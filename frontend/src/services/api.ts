import { supabase } from './supabase';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

async function getAuthToken(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token || '';
}

async function request<T = unknown>(
  method: string,
  endpoint: string,
  body?: Record<string, unknown>
): Promise<T> {
  const token = await getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Error en la solicitud');
  }

  return response.json();
}

export const api = {
  // Auth
  async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
  },

  async signup(email: string, password: string, full_name: string) {
    const response = await fetch(`${API_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, full_name }),
    });
    if (!response.ok) throw new Error('Signup failed');
    return response.json();
  },

  async getCurrentUser() {
    return request('GET', '/api/me');
  },

  // Surveys
  async createSurvey(surveyData: Record<string, unknown>) {
    return request<Record<string, unknown>>('POST', '/api/surveys', surveyData);
  },

  async getSurveys(status?: string) {
    const params = status ? `?status_filter=${status}` : '';
    return request<Array<Record<string, unknown>>>('GET', `/api/surveys${params}`);
  },

  async getSurvey(surveyId: string) {
    return request<Record<string, unknown>>('GET', `/api/surveys/${surveyId}`);
  },

  async updateSurvey(surveyId: string, surveyData: Record<string, unknown>) {
    return request<Record<string, unknown>>('PUT', `/api/surveys/${surveyId}`, surveyData);
  },

  async completeSurvey(surveyId: string) {
    return request<Record<string, unknown>>('POST', `/api/surveys/${surveyId}/complete`);
  },

  // Dashboard
  async getDashboardSummary() {
    return request<Record<string, unknown>>('GET', '/api/dashboard/summary');
  },

  async getPopulationStats() {
    return request<Array<Record<string, unknown>>>('GET', '/api/dashboard/population');
  },

  async getIncomeStats() {
    return request<Array<Record<string, unknown>>>('GET', '/api/dashboard/income');
  },

  async getHousingStats() {
    return request<Array<Record<string, unknown>>>('GET', '/api/dashboard/housing');
  },

  async getNeedsStats() {
    return request<Array<Record<string, unknown>>>('GET', '/api/dashboard/needs');
  },
};
