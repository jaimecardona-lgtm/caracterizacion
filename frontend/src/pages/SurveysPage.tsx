import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Edit } from 'lucide-react';
import { api } from '../services/api';
import { Survey } from '../types';

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const navigate = useNavigate();

  useEffect(() => {
    const loadSurveys = async () => {
      try {
        const data = await api.getSurveys(statusFilter);
        setSurveys(data as unknown as Survey[]);
      } catch (error) {
        console.error('Failed to load surveys:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSurveys();
  }, [statusFilter]);

  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      draft: 'Borrador',
      completed: 'Completada',
      reviewed: 'Revisada',
      cancelled: 'Cancelada',
    };
    return labels[status] || status;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Cargando encuestas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Encuestas</h1>
          <p className="text-gray-600">Gestiona tus caracterizaciones</p>
        </div>
        <button
          onClick={() => navigate('/surveys/new')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-5 h-5" />
          Nueva Caracterización
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <button
          onClick={() => setStatusFilter(undefined)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            !statusFilter ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Todas
        </button>
        <button
          onClick={() => setStatusFilter('draft')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            statusFilter === 'draft' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Borradores
        </button>
        <button
          onClick={() => setStatusFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            statusFilter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Completadas
        </button>
      </div>

      {surveys.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-600 mb-4">No hay encuestas disponibles</p>
          <button
            onClick={() => navigate('/surveys/new')}
            className="text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            Crear la primera caracterización
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Municipio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Jefe del Hogar</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Integrantes</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {surveys.map((survey) => (
                  <tr key={survey.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {new Date(survey.application_date).toLocaleDateString('es-ES')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{survey.territory_id ? 'Asignado' : '-'}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{survey.household_head_name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{survey.household_size}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(survey.status)}`}>
                        {getStatusLabel(survey.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => navigate(`/surveys/${survey.id}`)}
                        className="text-indigo-600 hover:text-indigo-700 p-1"
                        title="Ver"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      {survey.status === 'draft' && (
                        <button
                          onClick={() => navigate(`/surveys/${survey.id}/edit`)}
                          className="text-amber-600 hover:text-amber-700 p-1"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
