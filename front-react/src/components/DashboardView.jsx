import { useState } from 'react'
import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  History,
  LayoutDashboard,
  LogOut,
  Plus,
  Scissors,
  UserRound,
  UserRoundCog,
  UsersRound
} from 'lucide-react'

import { formatDate } from '../data'
import { Modal } from './ui'
import ClientPanel from './dashboard/ClientPanel'
import BarberPanel from './dashboard/BarberPanel'
import ManagerPanel from './dashboard/ManagerPanel'

const MENUS = {
  cliente: [
    ['overview', CalendarDays, 'Meus agendamentos'],
    ['profile', UserRound, 'Meu perfil']
  ],
  barbeiro: [
    ['agenda', CalendarDays, 'Minha agenda'],
    ['history', History, 'Atendimentos']
  ],
  gestor: [
    ['overview', LayoutDashboard, 'Visão geral'],
    ['appointments', CalendarDays, 'Agendamentos'],
    ['clients', UsersRound, 'Clientes'],
    ['services', Scissors, 'Serviços'],
    ['team', UserRoundCog, 'Profissionais'],
    ['reports', ChartNoAxesColumnIncreasing, 'Relatórios']
  ]
}

const HEADINGS = {
  cliente: ['Sua área', 'Acompanhe seus próximos momentos na barbearia.'],
  barbeiro: ['Área do profissional', 'Sua agenda de atendimentos e atualizações de status.'],
  gestor: ['Painel administrativo', 'Acompanhe os números e a rotina da barbearia.']
}

function DashboardView({ user, appointments = [], onLogout, onNavigate, onCancel, onStatus, onToast }) {
  const role = MENUS[user?.role] ? user.role : 'cliente'
  const menu = MENUS[role]

  const [section, setSection] = useState(menu[0][0])
  const [cancelTarget, setCancelTarget] = useState(null)

  const [kicker, subtitle] = HEADINGS[role]
  const title = menu.find(([id]) => id === section)?.[2] || menu[0][2]

  function confirmCancel() {
    onCancel?.(cancelTarget.id)
    setCancelTarget(null)
  }

  return (
    <section className="view active" id="view-dashboard">
      <div className="wrap dashboard">
        <div className="dashboard-head">
          <div>
            <div className="section-kicker">{kicker}</div>
            <h1>{title}</h1>
            <p>Olá, {user?.name}! {subtitle}</p>
          </div>

          <div className="dashboard-tools">
            <button type="button" className="button button-light" onClick={onLogout}>
              <LogOut className="icon icon-sm" />
              Sair
            </button>

            {role === 'cliente' && (
              <button type="button" className="button button-dark" onClick={() => onNavigate?.('booking')}>
                <Plus className="icon icon-sm" />
                Novo agendamento
              </button>
            )}
          </div>
        </div>

        <div className="dashboard-grid">
          <aside className="side-menu" aria-label="Menu do painel">
            {menu.map(([id, Icon, label]) => (
              <button
                type="button"
                key={id}
                className={section === id ? 'selected' : ''}
                onClick={() => setSection(id)}
              >
                <Icon className="icon" />
                <span>{label}</span>
              </button>
            ))}
          </aside>

          <div className="dash-content">
            {role === 'cliente' && (
              <ClientPanel
                section={section}
                user={user}
                appointments={appointments}
                onNavigate={onNavigate}
                onRequestCancel={setCancelTarget}
              />
            )}

            {role === 'barbeiro' && (
              <BarberPanel section={section} user={user} appointments={appointments} onStatus={onStatus} />
            )}

            {role === 'gestor' && (
              <ManagerPanel
                section={section}
                appointments={appointments}
                onSection={setSection}
                onToast={onToast}
              />
            )}
          </div>
        </div>
      </div>

      {cancelTarget && (
        <Modal
          title="Cancelar agendamento?"
          text={`Deseja cancelar ${cancelTarget.service} no dia ${formatDate(cancelTarget.date)} às ${cancelTarget.time}?`}
          confirmLabel="Cancelar horário"
          onConfirm={confirmCancel}
          onClose={() => setCancelTarget(null)}
        />
      )}
    </section>
  )
}

export default DashboardView

