import { Users, Calendar, TrendingUp, AlertCircle } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'
import { patients, appointments, payments, monthlyRevenue, sessionTypes } from '../utils/mockData'

const COLORS = ['#1D9E75', '#378ADD', '#EF9F27', '#888780']

const today = '2026-05-20'
const todayAppts = appointments.filter(a => a.date === today)
const activePatients = patients.filter(p => p.status === 'ativo').length
const monthRevenue = payments
  .filter(p => p.status === 'pago' && p.date.startsWith('2026-05'))
  .reduce((sum, p) => sum + p.amount, 0)
const pendingRevenue = payments
  .filter(p => p.status === 'pendente')
  .reduce((sum, p) => sum + p.amount, 0)

const statusBadge = {
  confirmado: <span className="badge badge-green">Confirmado</span>,
  pendente:   <span className="badge badge-amber">Pendente</span>,
  novo:       <span className="badge badge-blue">Novo</span>,
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display text-gray-900 font-normal">Visão geral</h1>
        <p className="text-sm text-gray-400 mt-0.5">Bem-vinda, Ana Paula!</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <Users size={14} /> Pacientes ativos
          </div>
          <p className="text-3xl font-display font-normal text-gray-900">{activePatients}</p>
          <p className="text-xs text-primary-300 mt-1">+3 este mês</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <Calendar size={14} /> Sessões hoje
          </div>
          <p className="text-3xl font-display font-normal text-gray-900">{todayAppts.length}</p>
          <p className="text-xs text-gray-400 mt-1">
            {todayAppts.filter(a => a.status === 'confirmado').length} confirmadas
          </p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <TrendingUp size={14} /> Receita em maio
          </div>
          <p className="text-3xl font-display font-normal text-gray-900">
            R$ {monthRevenue.toLocaleString('pt-BR')}
          </p>
          <p className="text-xs text-primary-300 mt-1">+12% vs abril</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <AlertCircle size={14} /> Pendências
          </div>
          <p className="text-3xl font-display font-normal text-gray-900">
            R$ {pendingRevenue.toLocaleString('pt-BR')}
          </p>
          <p className="text-xs text-red-400 mt-1">
            {payments.filter(p => p.status === 'pendente').length} pagamentos
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Receita mensal (R$)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyRevenue} barSize={32}>
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false}
                tickFormatter={v => `${v / 1000}k`} />
              <Tooltip formatter={v => [`R$ ${v.toLocaleString('pt-BR')}`, 'Receita']}
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 13 }} />
              <Bar dataKey="value" fill="#1D9E75" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Tipos de sessão</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={sessionTypes} dataKey="value" cx="50%" cy="50%"
                innerRadius={45} outerRadius={70} paddingAngle={3}>
                {sessionTypes.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {sessionTypes.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm" style={{ background: COLORS[i] }}></span>
                  <span className="text-gray-500">{s.name}</span>
                </div>
                <span className="font-medium text-gray-700">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agenda do dia */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-gray-700">Agenda de hoje</h2>
          <span className="text-xs text-gray-400">{todayAppts.length} sessões</span>
        </div>
        <div className="divide-y divide-gray-50">
          {todayAppts.map(appt => (
            <div key={appt.id} className="flex items-center gap-4 py-3">
              <span className="text-xs text-gray-400 w-10 flex-shrink-0">{appt.time}</span>
              <div className="w-2 h-2 rounded-full bg-primary-300 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{appt.patientName}</p>
                <p className="text-xs text-gray-400">{appt.type}</p>
              </div>
              {statusBadge[appt.status]}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
