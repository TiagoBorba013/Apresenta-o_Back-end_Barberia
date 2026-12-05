import { CalendarDays } from 'lucide-react'

import { STATUS, byDateTime, formatDate, money, parseDate } from '../../data'
import { StatusBadge } from '../ui'

function ClientPanel({ section, user, appointments, onNavigate, onRequestCancel }) {
  const mine = appointments.filter((item) => item.client === user?.name).sort(byDateTime)

  if (section === 'profile') {
    return (
      <div className="panel-surface">
        <div className="panel-title">
          <h2>Meu perfil</h2>
        </div>

        <div className="field-grid">
          <label className="field">
            Nome
            <input value={user?.name || ''} disabled readOnly />
          </label>

          <label className="field">
            E-mail
            <input value={user?.email || ''} disabled readOnly />
          </label>
        </div>

        <p style={{ color: '#838980', fontSize: 10, margin: '15px 0 0' }}>
          As informações de perfil estarão disponíveis quando a autenticação estiver conectada ao servidor.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="panel-title">
        <h2>Próximos horários</h2>
        <button type="button" className="subtle-link" onClick={() => onNavigate?.('booking')}>
          Novo agendamento +
        </button>
      </div>

      <div className="panel-surface">
        {mine.length > 0 ? (
          <div className="upcoming-list">
            {mine.map((item) => {
              const date = parseDate(item.date)

              return (
                <div className="upcoming-row" key={item.id}>
                  <div className="date-block">
                    <strong>{date.getDate()}</strong>
                    <small>{formatDate(item.date, { month: 'short' })}</small>
                  </div>

                  <div className="appointment-detail">
                    <strong>{item.service}</strong>
                    <span>{item.time} · {item.barber}</span>
                  </div>

                  <div>
                    {item.status === STATUS.CONFIRMED ? (
                      <button
                        type="button"
                        className="small-action"
                        aria-label={`Cancelar ${item.service}`}
                        onClick={() => onRequestCancel?.(item)}
                      >
                        Cancelar
                      </button>
                    ) : (
                      <StatusBadge status={item.status} />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <CalendarDays className="icon" />
            <strong>Nenhum horário por enquanto</strong>
            <span>Seu próximo corte pode começar com um clique.</span>
            <button
              type="button"
              className="button button-dark"
              style={{ marginTop: 14 }}
              onClick={() => onNavigate?.('booking')}
            >
              Agendar horário
            </button>
          </div>
        )}
      </div>

      <div className="panel-surface" style={{ marginTop: 14 }}>
        <div className="panel-title">
          <h2>Seu histórico</h2>
          <span style={{ fontSize: 9, color: '#818780' }}>Atendimentos recentes</span>
        </div>

        {mine.length > 0 ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>SERVIÇO</th>
                  <th>PROFISSIONAL</th>
                  <th>DATA</th>
                  <th>VALOR</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {mine.map((item) => (
                  <tr key={item.id}>
                    <td>{item.service}</td>
                    <td>{item.barber}</td>
                    <td>{formatDate(item.date)}</td>
                    <td>{money(item.price)}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: '#818780', fontSize: 10 }}>Seus atendimentos concluídos aparecem aqui.</p>
        )}
      </div>
    </>
  )
}

export default ClientPanel

