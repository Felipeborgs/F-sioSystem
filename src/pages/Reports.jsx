import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from 'recharts'
import { patients, payments, monthlyRevenue } from '../utils/mockData'

const sessionsByMonth = [
  { month: 'Jan', sessions: 28 },
  { month: 'Fev', sessions: 34 },
  { month: 'Mar', sessions: 30 },
  { month: 'Abr', sessions: 40 },
  { month: 'Mai', sessions: 45 },
]

export default function Reports() {
  const activePatients = patients.filter(p => p.status === 'ativo').length
  const inactivePatients = patients.filter(p => p.status === 'inativo').length

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-display text-gray-900 font-normal">Relatórios</h1>
        <p className="text-sm text-gray-400 mt-0.5">Análise de desempenho clínico</p>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Pacientes ativos',   value: activePatients,  color: 'text-primary-300' },
          { label: 'Pacientes inativos', value: inactivePatients, color: 'text-gray-500' },
          { label: 'Sessões em maio',    value: 45,              color: 'text-blue-500' },
          { label: 'Ticket médio',       value: 'R$ 165',        color: 'text-amber-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <p className={`text-2xl font-display font-normal ${color}`}>{value}</p>
            <p className="text-xs text-gray-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Gráfico receita */}
      <div className="card">
        <h2 className="text-sm font-medium text-gray-700 mb-4">Evolução de receita (R$)</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false}
              tickFormatter={v => `R$${v / 1000}k`} />
            <Tooltip formatter={v => [`R$ ${v.toLocaleString('pt-BR')}`, 'Receita']}
              contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 13 }} />
            <Line type="monotone" dataKey="value" stroke="#1D9E75" strokeWidth={2.5}
              dot={{ fill: '#1D9E75', r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico sessões */}
      <div className="card">
        <h2 className="text-sm font-medium text-gray-700 mb-4">Sessões realizadas por mês</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={sessionsByMonth} barSize={36}>
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 13 }} />
            <Bar dataKey="sessions" fill="#9FE1CB" radius={[6, 6, 0, 0]}
              label={{ position: 'top', fontSize: 11, fill: '#6b7280' }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
