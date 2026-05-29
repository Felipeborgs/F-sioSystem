import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, Calendar, Wallet,
  BarChart2, Settings, HeartPulse
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/dashboard',   label: 'Dashboard',   icon: LayoutDashboard },
  { to: '/pacientes',   label: 'Pacientes',   icon: Users },
  { to: '/agenda',      label: 'Agenda',      icon: Calendar },
  { to: '/financeiro',  label: 'Financeiro',  icon: Wallet },
  { to: '/relatorios',  label: 'Relatórios',  icon: BarChart2 },
]

export default function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 flex flex-col bg-white border-r border-gray-100 h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-primary-300 flex items-center justify-center">
          <HeartPulse size={18} className="text-white" />
        </div>
        <span className="font-display text-[17px] text-gray-900 tracking-tight">
          Fisio<span className="text-primary-300">System</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx('nav-item', isActive && 'active')
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-gray-100">
        <NavLink to="/configuracoes" className="nav-item">
          <Settings size={18} />
          Configurações
        </NavLink>
        <div className="flex items-center gap-3 mt-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-xs font-semibold text-primary-400">
            AP
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 leading-none">Ana Paula</p>
            <p className="text-xs text-gray-400 mt-0.5">Fisioterapeuta</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
