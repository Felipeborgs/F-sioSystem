import { useState } from 'react'
import { Plus, TrendingUp, Clock, CheckCircle } from 'lucide-react'
import { payments } from '../utils/mockData'

const methodIcon = { Pix: '💠', Cartão: '💳', Dinheiro: '💵' }

export default function Finance() {
  const [filter, setFilter] = useState('todos')

  const filtered = filter === 'todos' ? payments : payments.filter(p => p.status === filter)

  const totalPago = payments.filter(p => p.status === 'pago').reduce((s, p) => s + p.amount, 0)
  const totalPendente = payments.filter(p => p.status === 'pendente').reduce((s, p) => s + p.amount, 0)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display text-gray-900 font-normal">Financeiro</h1>
          <p className="text-sm text-gray-400 mt-0.5">Controle de pagamentos</p>
        </div>
        <button className="btn-primary">
          <Plus size={16} /> Novo lançamento
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
            <TrendingUp size={18} className="text-primary-300" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Total recebido</p>
            <p className="text-xl font-display font-normal text-gray-900">
              R$ {totalPago.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
            <Clock size={18} className="text-amber-500" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Pendente</p>
            <p className="text-xl font-display font-normal text-gray-900">
              R$ {totalPendente.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <CheckCircle size={18} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Total de lançamentos</p>
            <p className="text-xl font-display font-normal text-gray-900">{payments.length}</p>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="card">
        {/* Filtro */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-gray-700">Lançamentos</h2>
          <div className="flex gap-1">
            {['todos', 'pago', 'pendente'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs rounded-lg capitalize transition-colors ${
                  filter === f
                    ? 'bg-primary-300 text-white'
                    : 'bg-surface-secondary text-gray-500 hover:bg-gray-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map(payment => (
            <div key={payment.id} className="flex items-center justify-between py-3 gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{payment.patientName}</p>
                <p className="text-xs text-gray-400">{payment.date}</p>
              </div>
              <div className="text-xs text-gray-400">
                {payment.method !== '-' ? `${methodIcon[payment.method] ?? ''} ${payment.method}` : '—'}
              </div>
              <p className="font-medium text-gray-900 text-sm">
                R$ {payment.amount.toLocaleString('pt-BR')}
              </p>
              <span className={`badge flex-shrink-0 ${payment.status === 'pago' ? 'badge-green' : 'badge-amber'}`}>
                {payment.status}
              </span>
              {payment.status === 'pendente' && (
                <button className="text-xs text-primary-300 hover:underline font-medium flex-shrink-0">
                  Registrar
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
