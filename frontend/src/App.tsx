import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setIsAuthenticated(!!session)
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session)
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {isAuthenticated ? (
        <>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/surveys" element={<SurveysPage />} />
          <Route path="/surveys/new" element={<NewSurveyPage />} />
          <Route path="/surveys/:id/edit" element={<EditSurveyPage />} />
          <Route path="/surveys/:id" element={<ViewSurveyPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/territories" element={<TerritoriesPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  )
}

// Placeholder components
function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Caracterización Territorial</h1>
          <p className="mt-2 text-gray-600">Sistema de digitalización de fichas de caracterización</p>
        </div>
        <div className="card">
          <p className="text-center text-gray-600">Página de inicio de sesión en construcción...</p>
        </div>
      </div>
    </div>
  )
}

function ForgotPasswordPage() {
  return <div className="p-8"><h1>Recuperar contraseña</h1></div>
}

function DashboardPage() {
  return <div className="p-8"><h1>Dashboard</h1></div>
}

function SurveysPage() {
  return <div className="p-8"><h1>Encuestas</h1></div>
}

function NewSurveyPage() {
  return <div className="p-8"><h1>Nueva Encuesta</h1></div>
}

function EditSurveyPage() {
  return <div className="p-8"><h1>Editar Encuesta</h1></div>
}

function ViewSurveyPage() {
  return <div className="p-8"><h1>Ver Encuesta</h1></div>
}

function ReportsPage() {
  return <div className="p-8"><h1>Reportes</h1></div>
}

function TerritoriesPage() {
  return <div className="p-8"><h1>Territorios</h1></div>
}

function UsersPage() {
  return <div className="p-8"><h1>Usuarios</h1></div>
}

function ProfilePage() {
  return <div className="p-8"><h1>Perfil</h1></div>
}
