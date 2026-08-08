import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

export default function PublicSurveysPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulamos que las encuestas se cargan
    // En una implementación real, aquí obtendrías encuestas del backend
    setLoading(false);
  }, []);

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Caracterización Territorial</h1>
              <p className="text-gray-600 mt-2">Sistema de digitalización de fichas de caracterización</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Nueva Encuesta Card */}
          <div
            onClick={() => navigate('/surveys/new')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Plus className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Nueva Caracterización</h3>
                <p className="text-gray-600 text-sm">Comenzar a responder encuesta</p>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">¿Qué es esto?</h3>
            <p className="text-gray-600 text-sm">
              Sistema para recopilar información sobre caracterización territorial y socioeconómica de hogares y comunidades.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">¿Cuánto toma?</h3>
            <p className="text-gray-600 text-sm">
              Aproximadamente 30-45 minutos completar toda la caracterización. Puedes guardar tu progreso.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Características</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg">📋</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Formulario Completo</h3>
              <p className="text-gray-600 text-sm">Questionnaire exhaustivo en 16 pasos</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg">💾</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Guardar Progreso</h3>
              <p className="text-gray-600 text-sm">Guarda borradores y continúa después</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg">🔒</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Datos Seguros</h3>
              <p className="text-gray-600 text-sm">Encriptado y protegido</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-lg">⚡</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Rápido</h3>
              <p className="text-gray-600 text-sm">Interfaz intuitiva y responsive</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-indigo-600 rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">¿Listo para comenzar?</h2>
          <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
            Ayúdanos a caracterizar tu territorio y comunidad. Tu información es valiosa para mejorar los servicios.
          </p>
          <button
            onClick={() => navigate('/surveys/new')}
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Comenzar Ahora
          </button>
        </div>
      </div>
    </div>
  );
}
