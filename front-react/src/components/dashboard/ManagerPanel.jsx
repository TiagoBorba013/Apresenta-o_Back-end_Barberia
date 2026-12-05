import { useState } from 'react'
import { CalendarCheck2, CalendarDays, Plus, Receipt, Search, Star, Wallet, UsersRound } from 'lucide-react'

import {
  STATUS,
  addDays,
  barbers,
  byDateTime,
  formatDate,
  initials,
  isDayClosed,
  money,
  parseDate,
  services,
  timesForDate
} from '../../data'
import { StatusBadge } from '../ui'



const isActive = (item) => item.status !== STATUS.CANCELLED

function mondayOfThisWeek() {
  const today = parseDate(addDays(0))
  today.setDate(today.getDate() - ((today.getDay() + 6) % 7))
  return today
}

function revenueByWeek(appointments) {
  const monday = mondayOfThisWeek()
  const weeks = [0, 0, 0, 0]

  appointments.filter(isActive).forEach((item) => {
    const diffDays = Math.floor((parseDate(item.date) - monday) / 86400000)
    const week = Math.floor(diffDays / 7)
    if (week >= 0 && week < weeks.length) weeks[week] += item.price || 0
  })

  return weeks
}

function weekOccupancy(appointments) {
  const days = Array.from({ length: 7 }, (_, index) => addDays(index))

  const capacity = days
    .filter((day) => !isDayClosed(day))
    .reduce((total, day) => total + timesForDate(day).length * barbers.length, 0)

  const booked = appointments.filter((item) => isActive(item) && days.includes(item.date)).length

  return capacity ? Math.min(100, Math.round((booked / capacity) * 100)) : 0
}

function serviceRanking(appointments) {
  const active = appointments.filter(isActive)

  return services
    .map((service) => ({
      name: service.name,
      count: active.filter((item) => item.service === service.name).length
    }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((entry) => ({ ...entry, percent: Math.round((entry.count / active.length) * 100) }))
}

function summarize(appointments) {
  const active = appointments.filter(isActive)
  const revenue = active.reduce((total, item) => total + (item.price || 0), 0)
  const today = addDays(0)

  return {
    todayCount: active.filter((item) => item.date === today).length,
    clients: new Set(appointments.map((item) => item.client)).size,
    revenue,
    count: active.length,
    average: active.length ? revenue / active.length : 0
  }
}



function Metric({ label, icon: Icon, value, note, small }) {
  return (
    <article className="metric-card">
      <div className="metric-head">
        {label}
        <span className="metric-icon"><Icon className="icon" /></span>
      </div>
      <strong style={small ? { fontSize: 21 } : undefined}>{value}</strong>
      <small>{note}</small>
    </article>
  )
}

function AppointmentsTable({ rows, full = false }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>CLIENTE</th>
            <th>SERVIÇO</th>
            <th>PROFISSIONAL</th>
            <th>DATA</th>
            <th>HORÁRIO</th>
            {full && <th>VALOR</th>}
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((item) => (
              <tr key={item.id}>
                <td>{item.client}</td>
                <td>{item.service}</td>
                <td>{item.barber}</td>
                <td>{formatDate(item.date)}</td>
                <td>{item.time}</td>
                {full && <td>{money(item.price)}</td>}
                <td><StatusBadge status={item.status} /></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={full ? 7 : 6}>Nenhum agendamento encontrado.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function AllAppointments({ appointments }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Todos')

  const term = search.trim().toLowerCase()
  const rows = [...appointments]
    .sort(byDateTime)
    .filter((item) => status === 'Todos' || item.status === status)
    .filter((item) => `${item.client} ${item.service} ${item.barber}`.toLowerCase().includes(term))

  return (
    <div className="panel-surface">
      <div className="panel-title">
        <h2>Todos os agendamentos</h2>
      </div>

      <div className="toolbar">
        <label className="search-field">
          <Search className="icon" />
          <input
            placeholder="Buscar cliente ou serviço"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <select className="filter-select" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="Todos">Todos os status</option>
          {Object.values(STATUS).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <AppointmentsTable rows={rows} full />
    </div>
  )
}

function Clients({ appointments }) {
  const today = addDays(0)
  const names = [...new Set(appointments.map((item) => item.client))]

  const rows = names.map((client) => {
    const items = appointments.filter((item) => item.client === client).sort(byDateTime)
    const latest = items[items.length - 1]
    const next = items.find((item) => item.status === STATUS.CONFIRMED && item.date >= today)

    return { client, latest, next }
  })

  return (
    <div className="panel-surface">
      <div className="panel-title">
        <h2>Clientes cadastrados</h2>
        <span className="status">{names.length} clientes</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>CLIENTE</th>
              <th>SERVIÇO MAIS RECENTE</th>
              <th>PROFISSIONAL</th>
              <th>PRÓXIMO HORÁRIO</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ client, latest, next }) => (
              <tr key={client}>
                <td>
                  <div className="client-cell">
                    <span className="avatar">{initials(client)}</span>
                    {client}
                  </div>
                </td>
                <td>{latest.service}</td>
                <td>{latest.barber}</td>
                <td>{next ? `${formatDate(next.date)} · ${next.time}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Reports({ appointments }) {
  const stats = summarize(appointments)
  const weeks = revenueByWeek(appointments)
  const maxWeek = Math.max(...weeks, 1)

  const confirmed = appointments.filter(
    (item) => item.status === STATUS.CONFIRMED || item.status === STATUS.IN_PROGRESS
  ).length
  const done = appointments.filter((item) => item.status === STATUS.DONE).length
  const cancelled = appointments.filter((item) => item.status === STATUS.CANCELLED).length
  const total = appointments.length

  const pct = (value) => (total ? Math.round((value / total) * 100) : 0)
  const a = total ? (confirmed / total) * 100 : 0
  const b = total ? a + (done / total) * 100 : 0

  const donutBackground = total
    ? `conic-gradient(var(--green) 0 ${a}%, #d5e7a7 ${a}% ${b}%, #d8b493 ${b}% 100%)`
    : '#ecece5'

  return (
    <>
      <div className="metric-grid">
        <Metric label="Faturamento" icon={Wallet} value={money(stats.revenue)} note="agendamentos não cancelados" small />
        <Metric label="Atendimentos" icon={CalendarCheck2} value={stats.count} note="no período registrado" />
        <Metric label="Ticket médio" icon={Receipt} value={money(stats.average)} note="por atendimento" small />
      </div>

      <div className="dashboard-panels">
        <div className="panel-surface">
          <div className="panel-title">
            <h2>Faturamento por semana</h2>
          </div>

          <div className="report-chart">
            {weeks.map((value, index) => (
              <div className="bar-col" key={index} title={money(value)}>
                <span style={{ height: `${(value / maxWeek) * 100}%` }}></span>
                {index === 0 ? 'Esta sem.' : `Sem +${index}`}
              </div>
            ))}
          </div>
        </div>

        <div className="panel-surface">
          <div className="panel-title">
            <h2>Agendamentos por status</h2>
          </div>

          <div className="donut-wrap">
            <div className="donut" data-total={total} style={{ background: donutBackground }}></div>

            <div className="legend">
              <span><i></i>Confirmado {pct(confirmed)}%</span>
              <span><i></i>Concluído {pct(done)}%</span>
              <span><i></i>Cancelado {pct(cancelled)}%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}



function ManagerPanel({ section, appointments, onSection, onToast }) {
  if (section === 'appointments') return <AllAppointments appointments={appointments} />
  if (section === 'clients') return <Clients appointments={appointments} />
  if (section === 'reports') return <Reports appointments={appointments} />

  if (section === 'services') {
    return (
      <div className="panel-surface">
        <div className="panel-title">
          <h2>Catálogo de serviços</h2>
          <button
            type="button"
            className="button button-dark"
            onClick={() => onToast?.('Cadastro de serviço será conectado ao banco de dados na próxima etapa.')}
          >
            <Plus className="icon icon-sm" /> Novo serviço
          </button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>SERVIÇO</th>
                <th>DURAÇÃO</th>
                <th>PREÇO</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>{service.name}</td>
                  <td>{service.duration} min</td>
                  <td>{money(service.price)}</td>
                  <td><span className="status">Ativo</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  if (section === 'team') {
    return (
      <div className="panel-surface">
        <div className="panel-title">
          <h2>Profissionais</h2>
          <button
            type="button"
            className="button button-dark"
            onClick={() => onToast?.('Cadastro de profissionais será conectado ao banco de dados na próxima etapa.')}
          >
            <Plus className="icon icon-sm" /> Novo profissional
          </button>
        </div>

        <div className="barber-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {barbers.map((barber) => (
            <article className="barber-card" key={barber.id}>
              <img src={barber.image} alt={barber.name} />

              <div>
                <h3>{barber.name}</h3>
                <p>{barber.specialty}</p>
                <div className="barber-stars">
                  <Star className="icon icon-sm" /> {barber.rating} · Ativo
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  }

  
  const stats = summarize(appointments)
  const today = addDays(0)
  const upcoming = [...appointments]
    .filter((item) => item.status === STATUS.CONFIRMED && item.date >= today)
    .sort(byDateTime)
    .slice(0, 4)
  const recent = [...appointments].sort((a, b) => b.id - a.id).slice(0, 4)
  const ranking = serviceRanking(appointments)
  const occupancy = weekOccupancy(appointments)

  return (
    <>
      <div className="metric-grid">
        <Metric label="Agendamentos hoje" icon={CalendarDays} value={stats.todayCount} note="não cancelados" />
        <Metric label="Clientes" icon={UsersRound} value={stats.clients} note="com agendamentos registrados" />
        <Metric label="Faturamento" icon={Wallet} value={money(stats.revenue)} note="agendamentos não cancelados" small />
      </div>

      <div className="dashboard-panels">
        <div className="panel-surface">
          <div className="panel-title">
            <h2>Próximos atendimentos</h2>
            <button type="button" className="subtle-link" onClick={() => onSection?.('appointments')}>
              Ver todos
            </button>
          </div>

          {upcoming.length > 0 ? (
            <div className="upcoming-list">
              {upcoming.map((item) => (
                <div className="upcoming-row" key={item.id}>
                  <div className="date-block">
                    <strong>{item.time}</strong>
                    <small>{formatDate(item.date)}</small>
                  </div>

                  <div className="appointment-detail">
                    <strong>{item.client}</strong>
                    <span>{item.barber} · {item.service}</span>
                  </div>

                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CalendarDays className="icon" />
              <strong>Nenhum atendimento futuro</strong>
              <span>Os próximos horários confirmados aparecem aqui.</span>
            </div>
          )}
        </div>

        <div className="panel-surface">
          <div className="panel-title">
            <h2>Serviços mais procurados</h2>
            <button type="button" className="subtle-link" onClick={() => onSection?.('reports')}>
              Relatórios
            </button>
          </div>

          <div className="service-rank">
            {ranking.map((entry) => (
              <div key={entry.name}>
                <div className="rank-label">
                  <strong>{entry.name}</strong>
                  <span>{entry.percent}%</span>
                </div>
                <div className="progress-track">
                  <span style={{ width: `${entry.percent}%` }}></span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 19,
              paddingTop: 15,
              borderTop: '1px solid var(--line)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: 10, color: '#59645d' }}>Ocupação dos próximos 7 dias</span>
            <strong style={{ font: '800 18px Manrope' }}>{occupancy}%</strong>
          </div>
        </div>
      </div>

      <div className="panel-surface" style={{ marginTop: 14 }}>
        <div className="panel-title">
          <h2>Agendamentos recentes</h2>
          <button type="button" className="subtle-link" onClick={() => onSection?.('appointments')}>
            Ver todos
          </button>
        </div>

        <AppointmentsTable rows={recent} />
      </div>
    </>
  )
}

export default ManagerPanel

