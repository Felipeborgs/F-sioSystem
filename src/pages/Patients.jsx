import { useState } from 'react'
import { Search, UserPlus, Phone, Mail, Activity } from 'lucide-react'
import { patients } from '../utils/mockData'

export default function Patients() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('todos')

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'todos' || p.status === filter
    return matchSearch && matchFilter
  })

  const initials = name => name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display text-gray-900 font-normal">Pacientes</h1>
          <p className="text-sm text-gray-400 mt-0.5">{patients.length} cadastrados</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={16} /> Novo paciente
        </button>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-52">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou condição..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
        <div className="flex gap-1">
          {['todos', 'ativo', 'inativo'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-sm rounded-lg capitalize transition-colors ${
                filter === f
                  ? 'bg-primary-300 text-white'
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-surface-secondary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(patient => (
          <div key={patient.id} className="card hover:border-primary-200 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-sm font-semibold text-primary-400 flex-shrink-0">
                {initials(patient.name)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-gray-900 truncate">{patient.name}</p>
                  <span className={`badge flex-shrink-0 ${patient.status === 'ativo' ? 'badge-green' : 'badge-gray'}`}>
                    {patient.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{patient.age} anos</p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-50 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Activity size={12} className="text-primary-300" />
                {patient.condition}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Phone size={12} className="text-gray-400" />
                {patient.phone}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Mail size={12} className="text-gray-400" />
                {patient.email}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
              <span className="text-xs text-gray-400">{patient.sessions} sessões realizadas</span>
              <button className="text-xs text-primary-300 hover:underline font-medium">
                Ver perfil →
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 text-sm">
            Nenhum paciente encontrado.
          </div>
        )}
      </div>
    </div>
  )
}
