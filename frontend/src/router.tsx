import { createHashRouter, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SurveysPage from './pages/SurveysPage';
import PublicSurveysPage from './pages/PublicSurveysPage';
import NewSurveyPage from './pages/NewSurveyPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AppLayout from './components/layout/AppLayout';

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return user ? children : <Navigate to="/admin/login" replace />;
};

export const router = createHashRouter([
  // Public routes - Encuestas públicas
  {
    path: '/',
    element: <Navigate to="/surveys" replace />,
  },
  {
    path: '/surveys',
    element: <PublicSurveysPage />,
  },
  {
    path: '/surveys/new',
    element: <NewSurveyPage />,
  },

  // Admin routes - Requieren autenticación
  {
    path: '/admin/login',
    element: <LoginPage />,
  },
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AppLayout />
      </AdminRoute>
    ),
    children: [
      {
        path: '',
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'surveys',
        element: <SurveysPage />,
      },
      {
        path: 'surveys/new',
        element: <NewSurveyPage />,
      },
      {
        path: 'analytics',
        element: <AnalyticsPage />,
      },
    ],
  },

  {
    path: '*',
    element: <Navigate to="/surveys" replace />,
  },
]);
