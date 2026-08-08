import { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Home, TrendingUp, FileText } from 'lucide-react';
import { api } from '../services/api';
import { DashboardSummary, PopulationStats, IncomeStats, HousingStats, NeedStats } from '../types';

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [populationData, setPopulationData] = useState<PopulationStats[]>([]);
  const [incomeData, setIncomeData] = useState<IncomeStats[]>([]);
  const [housingData, setHousingData] = useState<HousingStats[]>([]);
  const [needsData, setNeedsData] = useState<NeedStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summary, pop, income, housing, needs] = await Promise.all([
          api.getDashboardSummary(),
          api.getPopulationStats(),
          api.getIncomeStats(),
          api.getHousingStats(),
          api.getNeedsStats(),
        ]);

        setSummary(summary as unknown as DashboardSummary);
        setPopulationData(pop as unknown as PopulationStats[]);
        setIncomeData(income as unknown as IncomeStats[]);
        setHousingData(housing as unknown as HousingStats[]);
        setNeedsData(needs as unknown as NeedStats[]);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading || !summary) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  const COLORS = ['#4f46e5', '#06b6d4', '#ec4899', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Análisis de caracterización territorial</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Hogares Caracterizados</p>
              <p className="text-2xl font-bold text-gray-900">{summary.total_households}</p>
            </div>
            <Home className="w-10 h-10 text-indigo-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Personas Caracterizadas</p>
              <p className="text-2xl font-bold text-gray-900">{summary.total_people}</p>
            </div>
            <Users className="w-10 h-10 text-cyan-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Promedio por Hogar</p>
              <p className="text-2xl font-bold text-gray-900">{summary.average_household_size.toFixed(1)}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-pink-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Encuestas Completadas</p>
              <p className="text-2xl font-bold text-gray-900">{summary.completed_surveys}</p>
            </div>
            <FileText className="w-10 h-10 text-amber-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600 mb-4">Ingreso menor a 1 SMMLV</p>
          <p className="text-3xl font-bold text-red-600">{summary.low_income_households}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600 mb-4">Sin cobertura completa de salud</p>
          <p className="text-3xl font-bold text-orange-600">{summary.without_full_health_coverage}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600 mb-4">Vivienda en mal estado</p>
          <p className="text-3xl font-bold text-yellow-600">{summary.bad_housing_households}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600 mb-4">Sin internet</p>
          <p className="text-3xl font-bold text-blue-600">{summary.without_internet}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Population Chart */}
        {populationData.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Población por Grupo</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={populationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="group_name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Income Chart */}
        {incomeData.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Rango de Ingresos</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={incomeData}
                  dataKey="count"
                  nameKey="range"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {incomeData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Housing Chart */}
        {housingData.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Estado de Vivienda</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={housingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="state" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Needs Chart */}
        {needsData.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Necesidades Frecuentes</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={needsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="need" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="count" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
