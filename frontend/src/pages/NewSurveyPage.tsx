import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Save, Check, Plus, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import { SurveyFormData, StepComponentProps } from '../types/survey';

const POPULATION_GROUPS = [
  'Primera infancia (0-5)',
  'Niñez (6-11)',
  'Adolescencia (12-17)',
  'Juventud (18-28)',
  'Adultos (29-59)',
  'Personas mayores',
  'Mujeres cabeza de hogar',
  'Personas con discapacidad',
  'Víctimas del conflicto armado',
  'Comunidades afrodescendientes',
  'Comunidades indígenas',
  'Comunidad ROM',
  'Población campesina',
  'Población LGBTIQ+',
  'Migrantes',
  'Personas cuidadoras',
];

const SERVICES = [
  'Acueducto',
  'Alcantarillado',
  'Energía eléctrica',
  'Gas domiciliario',
  'Recolección de residuos',
  'Internet',
  'Telefonía móvil',
  'Transporte público cercano',
];

const NEEDS = [
  'Empleo',
  'Mejoramiento de vivienda',
  'Alimentación',
  'Educación',
  'Salud',
  'Recreación',
  'Deporte',
  'Cultura',
  'Emprendimiento',
  'Atención psicosocial',
  'Seguridad',
  'Infraestructura',
  'Accesibilidad discapacidad',
  'Atención adulto mayor',
  'Atención juventud',
  'Atención mujeres',
];

const STRENGTHS = [
  'Liderazgo comunitario',
  'Emprendimiento',
  'Conocimientos técnicos',
  'Actividades culturales',
  'Actividades deportivas',
  'Organización comunitaria',
  'Agricultura',
  'Artesanías',
];

export default function NewSurveyPage() {
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<SurveyFormData>({
    // Step 1
    department: '',
    municipality: '',
    commune: '',
    neighborhood: '',
    community_organization: '',
    application_date: new Date().toISOString().split('T')[0],
    surveyor_position: '',

    // Step 2
    household_head_name: '',
    address: '',
    phone: '',
    household_size: 1,

    // Step 3
    population_groups: POPULATION_GROUPS.map(name => ({ name, is_present: false, people_count: 0 })),
    education_level: '',
    employment_status: '',
    monthly_income: '',

    // Step 4
    services: SERVICES.map(name => ({ name, has_service: false })),

    // Step 5
    health_info: {
      all_affiliated: false,
      regime: '',
      has_chronic_disease: false,
      chronic_disease_detail: '',
    },

    // Step 6
    education_info: {
      all_attending: false,
      attendance_reason: '',
    },

    // Step 7
    housing_info: {
      type: '',
      tenure: '',
      state: '',
    },

    // Step 8
    needs: NEEDS.map(name => ({ name, selected: false })),

    // Step 9
    strengths: STRENGTHS.map(name => ({ name, selected: false })),

    // Step 10
    public_services: [
      { service: 'Acueducto', state: '' },
      { service: 'Alcantarillado', state: '' },
      { service: 'Energía', state: '' },
      { service: 'Alumbrado público', state: '' },
      { service: 'Gas domiciliario', state: '' },
      { service: 'Recolección residuos', state: '' },
      { service: 'Internet', state: '' },
    ],

    // Step 11
    problems: [] as any[],

    // Step 12
    infrastructure: [
      { name: 'Parque', exists: false, state: '' },
      { name: 'Cancha deportiva', exists: false, state: '' },
      { name: 'Salón comunal', exists: false, state: '' },
      { name: 'Institución educativa', exists: false, state: '' },
      { name: 'Centro de salud', exists: false, state: '' },
      { name: 'Iglesia', exists: false, state: '' },
      { name: 'Biblioteca', exists: false, state: '' },
      { name: 'Zonas verdes', exists: false, state: '' },
    ],

    // Step 13
    proposals: '',

    // Step 14
    priorities: [
      { priority_order: 1, need: '', justification: '' },
      { priority_order: 2, need: '', justification: '' },
      { priority_order: 3, need: '', justification: '' },
    ],

    // Step 15
    observations: '',
    interviewee_name: '',
    surveyor_name: '',
    validation_date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (field: string, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNestedChange = (field: string, subfield: string, value: unknown) => {
    setFormData(prev => {
      const current = prev[field as keyof SurveyFormData];
      if (typeof current === 'object' && current !== null) {
        return {
          ...prev,
          [field]: {
            ...current,
            [subfield]: value,
          },
        };
      }
      return prev;
    });
  };

  const handleArrayChange = (field: string, index: number, subfield: string, value: unknown) => {
    setFormData(prev => {
      const current = prev[field as keyof SurveyFormData];
      if (Array.isArray(current)) {
        const arr = [...current];
        if (typeof arr[index] === 'object' && arr[index] !== null) {
          arr[index] = { ...arr[index], [subfield]: value };
        }
        return { ...prev, [field]: arr };
      }
      return prev;
    });
  };

  const handleAddProblem = () => {
    setFormData(prev => ({
      ...prev,
      problems: [...prev.problems, { problem: '', affected_population: '', priority: '' }],
    }));
  };

  const handleRemoveProblem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      problems: prev.problems.filter((_, i) => i !== index),
    }));
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    try {
      await api.createSurvey({
        ...formData,
        status: 'draft',
      });
      alert('Borrador guardado exitosamente');
    } catch (error) {
      alert('Error al guardar borrador: ' + (error as any).message);
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async () => {
    if (!formData.priorities.every(p => p.need && p.justification)) {
      alert('Las tres prioridades deben estar completas');
      return;
    }

    setSaving(true);
    try {
      await api.createSurvey({
        ...formData,
        status: 'completed',
      });
      navigate('/surveys');
    } catch (error) {
      alert('Error al completar: ' + (error as any).message);
    } finally {
      setSaving(false);
    }
  };

  const steps = [
    { number: 1, title: 'Información General' },
    { number: 2, title: 'Información del Hogar' },
    { number: 3, title: 'Población' },
    { number: 4, title: 'Educación & Empleo' },
    { number: 5, title: 'Servicios' },
    { number: 6, title: 'Salud' },
    { number: 7, title: 'Educación Escolar' },
    { number: 8, title: 'Vivienda' },
    { number: 9, title: 'Necesidades' },
    { number: 10, title: 'Potencialidades' },
    { number: 11, title: 'Estado de Servicios' },
    { number: 12, title: 'Diagnóstico Territorial' },
    { number: 13, title: 'Infraestructura' },
    { number: 14, title: 'Propuestas' },
    { number: 15, title: 'Prioridades' },
    { number: 16, title: 'Validación' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Nueva Caracterización</h1>
        <p className="text-gray-600">Paso {step} de 16</p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex justify-between mb-4">
          {steps.map((s) => (
            <div key={s.number} className="text-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  s.number === step
                    ? 'bg-indigo-600 text-white'
                    : s.number < step
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {s.number < step ? <Check className="w-5 h-5" /> : s.number}
              </div>
              <p className="text-xs text-gray-600 mt-2 max-w-12">{s.title}</p>
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${(step / 16) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow p-6">
        {step === 1 && (
          <StepOne formData={formData} handleChange={handleChange} />
        )}
        {step === 2 && (
          <StepTwo formData={formData} handleChange={handleChange} />
        )}
        {step === 3 && (
          <StepThree formData={formData} handleArrayChange={handleArrayChange} handleChange={handleChange} />
        )}
        {step === 4 && (
          <StepFour formData={formData} handleChange={handleChange} />
        )}
        {step === 5 && (
          <StepFive formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 6 && (
          <StepSix formData={formData} handleNestedChange={handleNestedChange} />
        )}
        {step === 7 && (
          <StepSeven formData={formData} handleNestedChange={handleNestedChange} />
        )}
        {step === 8 && (
          <StepEight formData={formData} handleNestedChange={handleNestedChange} />
        )}
        {step === 9 && (
          <StepNine formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 10 && (
          <StepTen formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 11 && (
          <StepEleven formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 12 && (
          <StepTwelve formData={formData} handleAddProblem={handleAddProblem} handleRemoveProblem={handleRemoveProblem} handleArrayChange={handleArrayChange} />
        )}
        {step === 13 && (
          <StepThirteen formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 14 && (
          <StepFourteen formData={formData} handleChange={handleChange} />
        )}
        {step === 15 && (
          <StepFifteen formData={formData} handleArrayChange={handleArrayChange} />
        )}
        {step === 16 && (
          <StepSixteen formData={formData} handleChange={handleChange} />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <button
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <ChevronLeft className="w-5 h-5" />
          Anterior
        </button>

        <div className="flex gap-2">
          {step < 16 && (
            <button
              onClick={handleSaveDraft}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              Guardar Borrador
            </button>
          )}

          {step === 16 ? (
            <button
              onClick={handleComplete}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg disabled:opacity-50"
            >
              <Check className="w-5 h-5" />
              Finalizar Encuesta
            </button>
          ) : (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
            >
              Siguiente
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Componentes de pasos

function StepOne({ formData, handleChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Información General</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departamento *</label>
          <input
            type="text"
            value={formData.department}
            onChange={(e) => handleChange?.('department', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Municipio *</label>
          <input
            type="text"
            value={formData.municipality}
            onChange={(e) => handleChange?.('municipality', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Comuna / Corregimiento *</label>
          <input
            type="text"
            value={formData.commune}
            onChange={(e) => handleChange?.('commune', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Barrio / Vereda / Sector *</label>
          <input
            type="text"
            value={formData.neighborhood}
            onChange={(e) => handleChange?.('neighborhood', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Organismo de Acción Comunal</label>
          <input
            type="text"
            value={formData.community_organization}
            onChange={(e) => handleChange?.('community_organization', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Aplicación *</label>
          <input
            type="date"
            value={formData.application_date}
            onChange={(e) => handleChange?.('application_date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cargo del Encuestador *</label>
          <input
            type="text"
            value={formData.surveyor_position}
            onChange={(e) => handleChange?.('surveyor_position', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>
      </div>
    </div>
  );
}

function StepTwo({ formData, handleChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Información del Hogar</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Jefe(a) del Hogar *</label>
        <input
          type="text"
          value={formData.household_head_name}
          onChange={(e) => handleChange?.('household_head_name', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Dirección *</label>
        <input
          type="text"
          value={formData.address}
          onChange={(e) => handleChange?.('address', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange?.('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Número de Integrantes *</label>
          <input
            type="number"
            min="1"
            value={formData.household_size}
            onChange={(e) => handleChange?.('household_size', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>
      </div>
    </div>
  );
}

function StepThree({ formData, handleArrayChange, handleChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Caracterización Poblacional</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-2 font-medium">Población</th>
              <th className="text-center px-4 py-2 font-medium">¿Sí?</th>
              <th className="text-center px-4 py-2 font-medium">Número</th>
            </tr>
          </thead>
          <tbody>
            {formData.population_groups.map((group, idx: number) => (
              <tr key={idx} className="border-t">
                <td className="px-4 py-3">{group.name}</td>
                <td className="px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={group.is_present}
                    onChange={(e) => {
                      handleArrayChange?.('population_groups', idx, 'is_present', e.target.checked);
                      if (!e.target.checked) {
                        handleArrayChange?.('population_groups', idx, 'people_count', 0);
                      }
                    }}
                    className="rounded"
                  />
                </td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    min="0"
                    disabled={!group.is_present}
                    value={group.people_count}
                    onChange={(e) => handleArrayChange?.('population_groups', idx, 'people_count', parseInt(e.target.value) || 0)}
                    className="w-20 px-2 py-1 border border-gray-300 rounded disabled:bg-gray-100"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nivel Educativo del Jefe</label>
          <select
            value={formData.education_level}
            onChange={(e) => handleChange?.('education_level', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          >
            <option value="">Selecciona...</option>
            <option>Ninguno</option>
            <option>Primaria</option>
            <option>Secundaria</option>
            <option>Técnica</option>
            <option>Tecnológica</option>
            <option>Universitaria</option>
            <option>Posgrado</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Situación Laboral</label>
          <select
            value={formData.employment_status}
            onChange={(e) => handleChange?.('employment_status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          >
            <option value="">Selecciona...</option>
            <option>Empleo formal</option>
            <option>Empleo informal</option>
            <option>Independiente</option>
            <option>Desempleado</option>
            <option>Pensionado</option>
            <option>Estudiante</option>
            <option>Oficios del hogar</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ingreso Mensual</label>
          <select
            value={formData.monthly_income}
            onChange={(e) => handleChange?.('monthly_income', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          >
            <option value="">Selecciona...</option>
            <option>Menos de 1 salario mínimo</option>
            <option>Entre 1 y 2</option>
            <option>Entre 2 y 3</option>
            <option>Más de 3</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function StepFour({ formData }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Educación y Empleo</h2>
      <p className="text-gray-600 text-sm">Información completada en el paso anterior</p>
      <p className="text-sm text-gray-600 mt-2">
        Nivel: <strong>{formData.education_level || 'No seleccionado'}</strong> |
        Situación: <strong>{formData.employment_status || 'No seleccionado'}</strong> |
        Ingreso: <strong>{formData.monthly_income || 'No seleccionado'}</strong>
      </p>
    </div>
  );
}

function StepFive({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Servicios del Hogar</h2>

      <div className="space-y-3">
        {formData.services.map((service: any, idx: number) => (
          <label key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={service.has_service}
              onChange={(e) => handleArrayChange?.('services', idx, 'has_service', e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <span className="font-medium text-gray-700">{service.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function StepSix({ formData, handleNestedChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Salud</h2>

      <div>
        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer">
          <input
            type="checkbox"
            checked={formData.health_info.all_affiliated}
            onChange={(e) => handleNestedChange?.('health_info', 'all_affiliated', e.target.checked)}
            className="w-4 h-4 rounded"
          />
          <span className="font-medium text-gray-700">Todos afiliados a salud</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Régimen de Salud</label>
        <select
          value={formData.health_info.regime}
          onChange={(e) => handleNestedChange?.('health_info', 'regime', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
        >
          <option value="">Selecciona...</option>
          <option>Contributivo</option>
          <option>Subsidiado</option>
          <option>No afiliado</option>
        </select>
      </div>

      <div>
        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer">
          <input
            type="checkbox"
            checked={formData.health_info.has_chronic_disease}
            onChange={(e) => handleNestedChange?.('health_info', 'has_chronic_disease', e.target.checked)}
            className="w-4 h-4 rounded"
          />
          <span className="font-medium text-gray-700">¿Enfermedad crónica?</span>
        </label>
      </div>

      {formData.health_info.has_chronic_disease && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">¿Cuál?</label>
          <input
            type="text"
            value={formData.health_info.chronic_disease_detail}
            onChange={(e) => handleNestedChange?.('health_info', 'chronic_disease_detail', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>
      )}
    </div>
  );
}

function StepSeven({ formData, handleNestedChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Educación Escolar</h2>

      <div>
        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer">
          <input
            type="checkbox"
            checked={formData.education_info.all_attending}
            onChange={(e) => handleNestedChange?.('education_info', 'all_attending', e.target.checked)}
            className="w-4 h-4 rounded"
          />
          <span className="font-medium text-gray-700">Todos los niños, niñas y adolescentes asisten</span>
        </label>
      </div>

      {!formData.education_info.all_attending && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">¿Por qué no asisten?</label>
          <textarea
            value={formData.education_info.attendance_reason}
            onChange={(e) => handleNestedChange?.('education_info', 'attendance_reason', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            rows={3}
          />
        </div>
      )}
    </div>
  );
}

function StepEight({ formData, handleNestedChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Vivienda</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Vivienda *</label>
        <select
          value={formData.housing_info.type}
          onChange={(e) => handleNestedChange?.('housing_info', 'type', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        >
          <option value="">Selecciona...</option>
          <option>Casa</option>
          <option>Apartamento</option>
          <option>Finca</option>
          <option>Rancho</option>
          <option>Otro</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tenencia *</label>
        <select
          value={formData.housing_info.tenure}
          onChange={(e) => handleNestedChange?.('housing_info', 'tenure', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        >
          <option value="">Selecciona...</option>
          <option>Propia</option>
          <option>Arrendada</option>
          <option>Familiar</option>
          <option>Ocupante</option>
          <option>Otra</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Estado *</label>
        <select
          value={formData.housing_info.state}
          onChange={(e) => handleNestedChange?.('housing_info', 'state', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        >
          <option value="">Selecciona...</option>
          <option>Bueno</option>
          <option>Regular</option>
          <option>Malo</option>
        </select>
      </div>
    </div>
  );
}

function StepNine({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Necesidades</h2>

      <div className="space-y-3">
        {formData.needs.map((need, idx: number) => (
          <label key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={need.selected}
              onChange={(e) => handleArrayChange?.('needs', idx, 'selected', e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <span className="font-medium text-gray-700">{need.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function StepTen({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Potencialidades</h2>

      <div className="space-y-3">
        {formData.strengths.map((strength, idx: number) => (
          <label key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={strength.selected}
              onChange={(e) => handleArrayChange?.('strengths', idx, 'selected', e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <span className="font-medium text-gray-700">{strength.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function StepEleven({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Estado de Servicios Públicos</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-2 font-medium">Servicio</th>
              <th className="text-center px-4 py-2 font-medium">Bueno</th>
              <th className="text-center px-4 py-2 font-medium">Regular</th>
              <th className="text-center px-4 py-2 font-medium">Malo</th>
              <th className="text-center px-4 py-2 font-medium">No existe</th>
            </tr>
          </thead>
          <tbody>
            {formData.public_services.map((service, idx: number) => (
              <tr key={idx} className="border-t">
                <td className="px-4 py-3">{service.service}</td>
                {['Bueno', 'Regular', 'Malo', 'No existe'].map((state) => (
                  <td key={state} className="px-4 py-3 text-center">
                    <input
                      type="radio"
                      name={`service-${idx}`}
                      checked={service.state === state}
                      onChange={() => handleArrayChange?.('public_services', idx, 'state', state)}
                      className="w-4 h-4"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StepTwelve({ formData, handleAddProblem, handleRemoveProblem, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Diagnóstico Territorial</h2>
        <button
          onClick={() => handleAddProblem?.()}
          className="flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm"
        >
          <Plus className="w-4 h-4" />
          Agregar Problemática
        </button>
      </div>

      {formData.problems.length === 0 ? (
        <p className="text-gray-600 py-8 text-center">Sin problemáticas agregadas</p>
      ) : (
        <div className="space-y-4">
          {formData.problems.map((problem, idx: number) => (
            <div key={idx} className="p-4 border border-gray-200 rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-gray-700">Problemática {idx + 1}</span>
                <button
                  onClick={() => handleRemoveProblem?.(idx)}
                  className="text-red-600 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <input
                type="text"
                placeholder="Problema"
                value={problem.problem}
                onChange={(e) => handleArrayChange?.('problems', idx, 'problem', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                placeholder="¿A quién afecta?"
                value={problem.affected_population}
                onChange={(e) => handleArrayChange?.('problems', idx, 'affected_population', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />

              <select
                value={problem.priority}
                onChange={(e) => handleArrayChange?.('problems', idx, 'priority', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              >
                <option value="">Prioridad...</option>
                <option>Alta</option>
                <option>Media</option>
                <option>Baja</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StepThirteen({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Infraestructura</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-2 font-medium">Equipamiento</th>
              <th className="text-center px-4 py-2 font-medium">¿Existe?</th>
              <th className="text-center px-4 py-2 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {formData.infrastructure.map((infra, idx: number) => (
              <tr key={idx} className="border-t">
                <td className="px-4 py-3">{infra.name}</td>
                <td className="px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={infra.exists}
                    onChange={(e) => handleArrayChange?.('infrastructure', idx, 'exists', e.target.checked)}
                    className="w-4 h-4"
                  />
                </td>
                <td className="px-4 py-3">
                  <select
                    disabled={!infra.exists}
                    value={infra.state || ''}
                    onChange={(e) => handleArrayChange?.('infrastructure', idx, 'state', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs disabled:bg-gray-100"
                  >
                    <option value="">Selecciona...</option>
                    <option>Bueno</option>
                    <option>Regular</option>
                    <option>Malo</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StepFourteen({ formData, handleChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Propuestas</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ¿Qué acciones considera prioritarias?
        </label>
        <textarea
          value={formData.proposals}
          onChange={(e) => handleChange?.('proposals', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          rows={6}
          placeholder="Describe las acciones prioritarias..."
        />
      </div>
    </div>
  );
}

function StepFifteen({ formData, handleArrayChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Prioridades Comunales</h2>

      {formData.priorities.map((priority, idx: number) => (
        <div key={idx} className="p-4 border border-gray-200 rounded-lg space-y-3">
          <h3 className="font-semibold text-gray-700">Prioridad {priority.priority_order}</h3>

          <input
            type="text"
            placeholder="Necesidad"
            value={priority.need}
            onChange={(e) => handleArrayChange?.('priorities', idx, 'need', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />

          <textarea
            placeholder="Justificación"
            value={priority.justification}
            onChange={(e) => handleArrayChange?.('priorities', idx, 'justification', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            rows={3}
            required
          />
        </div>
      ))}
    </div>
  );
}

function StepSixteen({ formData, handleChange }: StepComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Observaciones y Validación</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
        <textarea
          value={formData.observations}
          onChange={(e) => handleChange?.('observations', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          rows={4}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Entrevistado *</label>
          <input
            type="text"
            value={formData.interviewee_name}
            onChange={(e) => handleChange?.('interviewee_name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Encuestador *</label>
          <input
            type="text"
            value={formData.surveyor_name}
            onChange={(e) => handleChange?.('surveyor_name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Validación *</label>
        <input
          type="date"
          value={formData.validation_date}
          onChange={(e) => handleChange?.('validation_date', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          required
        />
      </div>
    </div>
  );
}
