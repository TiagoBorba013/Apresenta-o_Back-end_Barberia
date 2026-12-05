import { CalendarDays, CircleCheck, Clock3 } from 'lucide-react'

import { STATUS, addDays, byDateTime, formatDate, money } from '../../data'
import { StatusBadge } from '../ui'

function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <CalendarDays className="icon" />
      <strong>{title}</strong>
      <span>{text}</span>
    </div>
  )
}

function BarberPanel({ section, user, appointments, onStatus }) {
  
  const agenda = appointments.filter((item) => item.barber === user?.name).sort(byDateTime)

  if (section === 'history') {
    return (
      <div className="panel-surface">
        <div className="panel-title">
          <h2>Atendimentos recentes</h2>
        </div>

        {agenda.length > 0 ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>CLIENTE</th>
                  <th>SERVIÇO</th>
                  <th>DATA</th>
                  <th>VALOR</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {agenda.map((item) => (
                  <tr key={item.id}>
                    <td>{item.client}</td>
                    <td>{item.service}</td>
                    <td>{formatDate(item.date)}</td>
                    <td>{money(item.price)}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Nenhum atendimento ainda" text="Seus atendimentos aparecerão aqui." />
        )}
      </div>
    )
  }

  const today = addDays(0)
  const todayList = agenda.filter((item) => item.date === today && item.status !== STATUS.CANCELLED)
  const upcoming = agenda.filter((item) => item.date > today && item.status !== STATUS.CANCELLED)
  const next = agenda.find((item) => item.date >= today && item.status === STATUS.CONFIRMED)
  const doneCount = agenda.filter((item) => item.status === STATUS.DONE).length

  return (
    <>
      <div className="metric-grid">
        <article className="metric-card">
          <div className="metric-head">
            Hoje
            <span className="metric-icon"><CalendarDays className="icon" /></span>
          </div>
          <strong>{todayList.length}</strong>
          <small>atendimentos marcados para hoje</small>
        </article>

        <article className="metric-card">
          <div className="metric-head">
            Concluídos
            <span className="metric-icon"><CircleCheck className="icon" /></span>
          </div>
          <strong>{doneCount}</strong>
          <small>no total</small>
        </article>

        <article className="metric-card">
          <div className="metric-head">
            Próximo
            <span className="metric-icon"><Clock3 className="icon" /></span>
          </div>
          <strong style={{ fontSize: 20 }}>{next ? next.time : '—'}</strong>
          <small>
            {next
              ? `${formatDate(next.date)} · ${next.service} · ${next.client}`
              : 'Nenhum horário confirmado'}
          </small>
        </article>
      </div>

      <div className="panel-title">
        <h2>Agenda de hoje</h2>
        <span style={{ fontSize: 10, color: '#818780' }}>
          {formatDate(today, { weekday: 'long', day: '2-digit', month: 'long' })}
        </span>
      </div>

      {todayList.length > 0 ? (
        <div className="day-agenda">
          {todayList.map((item) => (
            <article className="agenda-item" key={item.id}>
              <div className="agenda-time">{item.time}</div>

              <div>
                <h3>{item.client}</h3>
                <p>{item.service} · {money(item.price)}</p>
              </div>

              <div className="agenda-actions">
                {item.status === STATUS.CONFIRMED && (
                  <button
                    type="button"
                    className="small-action primary"
                    onClick={() => onStatus?.(item.id, STATUS.IN_PROGRESS)}
                  >
                    Iniciar
                  </button>
                )}

                {item.status === STATUS.IN_PROGRESS && (
                  <button
                    type="button"
                    className="small-action primary"
                    onClick={() => onStatus?.(item.id, STATUS.DONE)}
                  >
                    Finalizar
                  </button>
                )}

                {item.status === STATUS.DONE && <StatusBadge status={item.status} />}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="Nenhum atendimento hoje" text="Sua agenda de hoje está livre." />
      )}

      <div className="panel-title" style={{ marginTop: 20 }}>
        <h2>Próximos atendimentos</h2>
      </div>

      {upcoming.length > 0 ? (
        <div className="day-agenda">
          {upcoming.map((item) => (
            <article className="agenda-item" key={item.id}>
              <div className="agenda-time">{item.time}</div>

              <div>
                <h3>{item.client}</h3>
                <p>
                  {formatDate(item.date, { weekday: 'short', day: '2-digit', month: 'short' })} · {item.service} · {money(item.price)}
                </p>
              </div>

              <div className="agenda-actions">
                <StatusBadge status={item.status} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum atendimento futuro"
          text="Ainda não há horários marcados para os próximos dias."
        />
      )}
    </>
  )
}

export default BarberPanel

