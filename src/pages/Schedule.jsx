import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { format, addDays, subDays, parseISO, isSameDay } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { appointments } from '../utils/mockData'

const statusStyle = {
  confirmado: 'bg-primary-50 border-l-2 border-primary-300',
  pendente:   'bg-amber-50 border-l-2 border-amber-400',
  novo:       'bg-blue-50 border-l-2 border-blue-400',
  cancelado:  'bg-gray-50 border-l-2 border-gray-300',
}

const statusBadge = {
  confirmado: <span className="badge badge-green">Confirmado</span>,
  pendente:   <span className="badge badge-amber">Pendente</span>,
  novo:       <span className="badge badge-blue">Novo</span>,
  cancelado:  <span className="badge badge-gray">Cancelado</span>,
}

export default function Schedule() {
  const [currentDate, setCurrentDate] = useState(new Date('2026-05-20'))

  const dayAppts = appointments.filter(a =>
    isSameDay(parseISO(a.date), currentDate)
  ).sort((a, b) => a.time.localeCompare(b.time))

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(new Date('2026-05-18'), i)
    return {
      date: d,
      label: format(d, 'EEE', { locale: ptBR }),
      day: format(d, 'd'),
      hasAppts: appointments.some(a => isSameDay(parseISO(a.date), d)),
    }
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display text-gray-900 font-normal">Agenda</h1>
          <p className="text-sm text-gray-400 mt-0.5 capitalize">
            {format(currentDate, "MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>
        <button className="btn-primary">
          <Plus size={16} /> Agendar sessão
        </button>
      </div>

      {/* Navegação semana */}
      <div className="card !p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentDate(d => subDays(d, 7))}
            className="btn-secondary !px-2 !py-1.5"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex-1 grid grid-cols-7 gap-1">
            {weekDays.map(({ date, label, day, hasAppts }) => {
              const isSelected = isSameDay(date, currentDate)
              return (
                <button
                  key={day}
                  onClick={() => setCurrentDate(date)}
                  className={`flex flex-col items-center py-2 rounded-lg transition-colors text-sm ${
                    isSelected
                      ? 'bg-primary-300 text-white'
                      : 'hover:bg-surface-secondary text-gray-600'
                  }`}
                >
                  <span className={`text-xs capitalize mb-1 ${isSelected ? 'text-primary-100' : 'text-gray-400'}`}>
                    {label}
                  </span>
                  <span className="font-medium">{day}</span>
                  {hasAppts && (
                    <span className={`w-1 h-1 rounded-full mt-1 ${isSelected ? 'bg-white' : 'bg-primary-300'}`}></span>
                  )}
                </button>
              )
            })}
          </div>
          <button
            onClick={() => setCurrentDate(d => addDays(d, 7))}
            className="btn-secondary !px-2 !py-1.5"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Sessões do dia */}
      <div>
        <h2 className="text-sm font-medium text-gray-500 mb-3 capitalize">
          {format(currentDate, "EEEE, d 'de' MMMM", { locale: ptBR })} · {dayAppts.length} sessões
        </h2>
        {dayAppts.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-400 text-sm">Nenhuma sessão agendada para este dia.</p>
            <button className="btn-primary mt-3 mx-auto">
              <Plus size={15} /> Agendar
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {dayAppts.map(appt => (
              <div key={appt.id} className={`card !p-4 cursor-pointer ${statusStyle[appt.status]}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{appt.time}</p>
                      <p className="text-xs text-gray-400">{appt.duration} min</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{appt.patientName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{appt.type}</p>
                    </div>
                  </div>
                  {statusBadge[appt.status]}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
