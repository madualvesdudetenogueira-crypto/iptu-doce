
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  UsersRound,
  Building2,
  ClipboardList,
  CircleDollarSign,
  ChartNoAxesColumnIncreasing
} from 'lucide-react'

const links = [
  { to: '/', label: 'Visão geral', icon: LayoutDashboard, end: true },
  { to: '/contribuintes', label: 'Contribuintes', icon: UsersRound },
  { to: '/imoveis', label: 'Cadastro imobiliário', icon: Building2 },
  { to: '/lancamentos', label: 'Tributos lançados', icon: ClipboardList },
  { to: '/pagamentos', label: 'Arrecadação', icon: CircleDollarSign },
  { to: '/relatorios', label: 'Indicadores', icon: ChartNoAxesColumnIncreasing }
]

export default function MenuLateral() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">⌂</div>
        <div>
          <strong>IPTU Doce</strong>
          <small>PORTAL TRIBUTÁRIO</small>
        </div>
      </div>

      <span className="side-label">NAVEGAÇÃO</span>

      <nav>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-note">
        <span>✦</span>
        <b>Controle municipal</b>
        <small>Cadastros, tributos e arrecadação em um só painel.</small>
      </div>

      <div className="side-footer">
        IPTU DOCE · ADMINISTRAÇÃO
      </div>
    </aside>
  )
}
