import { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText, File } from 'lucide-react';
import { api } from '../services/api';

interface DashboardData {
  summary: {
    total_households: number;
    total_people: number;
    average_household_size: number;
    completed_surveys: number;
    draft_surveys: number;
    low_income_households: number;
    without_full_health_coverage: number;
    bad_housing_households: number;
    without_internet: number;
  };
  population: { group_name: string; total: number }[];
  income: { range: string; count: number }[];
  housing: { state: string; count: number }[];
  needs: { need: string; count: number }[];
}

const COLORS = ['#4F46E5', '#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#06B6D4'];

export default function AnalyticsPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summary, population, income, housing, needs] = await Promise.all([
          api.get('/api/dashboard/summary'),
          api.get('/api/dashboard/population'),
          api.get('/api/dashboard/income'),
          api.get('/api/dashboard/housing'),
          api.get('/api/dashboard/needs'),
        ]);

        setData({
          summary: summary as DashboardData['summary'],
          population: population as DashboardData['population'],
          income: income as DashboardData['income'],
          housing: housing as DashboardData['housing'],
          needs: needs as DashboardData['needs'],
        });
      } catch (error) {
        console.error('Failed to load analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const exportToJSON = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    downloadFile(blob, 'reporte-caracterizacion.json');
  };

  const exportToCSV = () => {
    if (!data) return;

    let csv = 'REPORTE DE CARACTERIZACIÓN TERRITORIAL\n\n';
    csv += 'RESUMEN GENERAL\n';
    csv += `Total de Hogares,${data.summary.total_households}\n`;
    csv += `Total de Personas,${data.summary.total_people}\n`;
    csv += `Promedio por Hogar,${data.summary.average_household_size}\n`;
    csv += `Encuestas Completadas,${data.summary.completed_surveys}\n`;
    csv += `Encuestas en Borrador,${data.summary.draft_surveys}\n\n`;

    csv += 'GRUPOS POBLACIONALES\n';
    csv += 'Grupo,Total\n';
    data.population.forEach(p => {
      csv += `"${p.group_name}",${p.total}\n`;
    });

    csv += '\nRANGOS DE INGRESO\n';
    csv += 'Rango,Cantidad\n';
    data.income.forEach(i => {
      csv += `"${i.range}",${i.count}\n`;
    });

    csv += '\nESTADO DE VIVIENDA\n';
    csv += 'Estado,Cantidad\n';
    data.housing.forEach(h => {
      csv += `"${h.state}",${h.count}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, 'reporte-caracterizacion.csv');
  };

  const exportToXML = () => {
    if (!data) return;

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<Reporte>\n';
    xml += '  <Titulo>Reporte de Caracterización Territorial</Titulo>\n';
    xml += '  <ResumenGeneral>\n';
    xml += `    <TotalHogares>${data.summary.total_households}</TotalHogares>\n`;
    xml += `    <TotalPersonas>${data.summary.total_people}</TotalPersonas>\n`;
    xml += `    <PromedioHogar>${data.summary.average_household_size}</PromedioHogar>\n`;
    xml += `    <EncuestasCompletadas>${data.summary.completed_surveys}</EncuestasCompletadas>\n`;
    xml += `    <EncuestasEnBorrador>${data.summary.draft_surveys}</EncuestasEnBorrador>\n`;
    xml += '  </ResumenGeneral>\n';

    xml += '  <GruposPoblacionales>\n';
    data.population.forEach(p => {
      xml += `    <Grupo nombre="${p.group_name}">${p.total}</Grupo>\n`;
    });
    xml += '  </GruposPoblacionales>\n';

    xml += '  <RangosIngreso>\n';
    data.income.forEach(i => {
      xml += `    <Rango nombre="${i.range}">${i.count}</Rango>\n`;
    });
    xml += '  </RangosIngreso>\n';

    xml += '</Reporte>';

    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8;' });
    downloadFile(blob, 'reporte-caracterizacion.xml');
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Cargando análisis...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return <div className="p-6">No hay datos disponibles</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Analítica</h1>
        <div className="flex gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Download size={20} /> CSV/Excel
          </button>
          <button
            onClick={exportToXML}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <File size={20} /> XML
          </button>
          <button
            onClick={exportToJSON}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <FileText size={20} /> JSON
          </button>
        </div>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Total Hogares</p>
          <p className="text-2xl font-bold">{data.summary.total_households}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Total Personas</p>
          <p className="text-2xl font-bold">{data.summary.total_people}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Promedio/Hogar</p>
          <p className="text-2xl font-bold">{data.summary.average_household_size}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Completadas</p>
          <p className="text-2xl font-bold text-green-600">{data.summary.completed_surveys}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600 text-sm">En Borrador</p>
          <p className="text-2xl font-bold text-yellow-600">{data.summary.draft_surveys}</p>
        </div>
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grupos Poblacionales */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Grupos Poblacionales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.population}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="group_name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ingreso */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Distribución de Ingresos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data.income} dataKey="count" nameKey="range" cx="50%" cy="50%" outerRadius={100}>
                {data.income.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Estado Vivienda */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Estado de Vivienda</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.housing}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="state" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#7C3AED" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Necesidades */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Top 10 Necesidades</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.needs} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="need" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="count" fill="#EC4899" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Sin Cobertura de Salud</p>
          <p className="text-2xl font-bold text-red-600">{data.summary.without_full_health_coverage}</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Vivienda Mala</p>
          <p className="text-2xl font-bold text-orange-600">{data.summary.bad_housing_households}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Sin Internet</p>
          <p className="text-2xl font-bold text-blue-600">{data.summary.without_internet}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-gray-600 text-sm">Bajos Ingresos</p>
          <p className="text-2xl font-bold text-yellow-600">{data.summary.low_income_households}</p>
        </div>
      </div>
    </div>
  );
}
