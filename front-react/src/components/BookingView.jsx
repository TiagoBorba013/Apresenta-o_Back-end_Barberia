import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, ShieldCheck, UsersRound } from 'lucide-react'

import {
  ANY_BARBER,
  addDays,
  barbers,
  firstFreeBarber,
  formatDate,
  formatPhone,
  isDayClosed,
  isPastSlot,
  isSlotTaken,
  money,
  parseDate,
  services,
  timesForDate
} from '../data'

const STEPS = ['Serviço', 'Profissional', 'Data e hora', 'Confirmação']
const MAX_WEEK_OFFSET = 3
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=75'

function BookingView({ user, appointments = [], onComplete, onToast }) {
  const [step, setStep] = useState(1)
  const [service, setService] = useState(null)
  const [barber, setBarber] = useState('')
  const [weekOffset, setWeekOffset] = useState(0)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState('')

  const days = Array.from({ length: 7 }, (_, index) => addDays(weekOffset * 7 + index))
  const times = timesForDate(date)

  const canContinue =
    (step === 1 && service) ||
    (step === 2 && barber) ||
    (step === 3 && date && time) ||
    step === 4

  function handleNext() {
    if (step < 3) {
      setStep(step + 1)
      return
    }

    if (step === 3) {
      if (!name.trim() || phone.replace(/\D/g, '').length < 10) {
        onToast?.('Informe seu nome e um celular válido com DDD.')
        return
      }

      if (isPastSlot(date, time)) {
        onToast?.('Esse horário já passou. Escolha outro.')
        setTime('')
        return
      }

      setStep(4)
      return
    }

    
    const finalBarber = barber === ANY_BARBER ? firstFreeBarber(appointments, date, time) : barber

    if (!finalBarber || isSlotTaken(appointments, date, time, finalBarber)) {
      onToast?.('Esse horário acabou de ser ocupado. Escolha outro.')
      setTime('')
      setStep(3)
      return
    }

    onComplete?.({ service, barber: finalBarber, date, time, name: name.trim(), phone })
  }

  function weekLabel() {
    const first = formatDate(days[0])
    const last = formatDate(days[6])
    return `${first} – ${last}`
  }

  return (
    <section className="view active" id="view-booking">
      <div className="wrap booking-page">
        <div className="page-heading">
          <div className="section-kicker">Reserva online</div>
          <h1>Seu próximo horário começa aqui.</h1>
          <p>Escolha o serviço, o profissional e o melhor momento para você.</p>
        </div>

        <div className="booking-layout">
          <div className="booking-main">
            <div className="stepper">
              {STEPS.map((label, index) => (
                <div
                  className={`step ${step === index + 1 ? 'current' : ''} ${step > index + 1 ? 'done' : ''}`}
                  key={label}
                  aria-current={step === index + 1 ? 'step' : undefined}
                >
                  <span className="step-number">{step > index + 1 ? '✓' : index + 1}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="step-content">
              {step === 1 && (
                <>
                  <h2>Qual vai ser?</h2>
                  <p>Escolha um serviço para ver o valor e a duração.</p>

                  <div className="choice-grid">
                    {services.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className={`choice-card ${service?.id === item.id ? 'selected' : ''}`}
                        onClick={() => setService(item)}
                      >
                        <img className="choice-thumb" src={item.image} alt="" loading="lazy" />
                        <span className="choice-copy">
                          <strong>{item.name}</strong>
                          <span>{item.duration} min · {item.description}</span>
                        </span>
                        <span className="choice-price">{money(item.price)}</span>
                        <span className="radio-mark"></span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2>Com quem você quer agendar?</h2>
                  <p>Escolha seu profissional preferido ou deixe a gente encontrar o primeiro horário.</p>

                  <div className="choice-grid">
                    <button
                      type="button"
                      className={`choice-card ${barber === ANY_BARBER ? 'selected' : ''}`}
                      onClick={() => setBarber(ANY_BARBER)}
                    >
                      <span
                        className="choice-thumb"
                        style={{ display: 'grid', placeItems: 'center', background: '#edf1e7', color: 'var(--green)' }}
                      >
                        <UsersRound className="icon" />
                      </span>
                      <span className="choice-copy">
                        <strong>Sem preferência</strong>
                        <span>Mais opções de horário</span>
                      </span>
                      <span className="radio-mark"></span>
                    </button>

                    {barbers.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className={`choice-card ${barber === item.name ? 'selected' : ''}`}
                        onClick={() => setBarber(item.name)}
                      >
                        <img className="choice-thumb" src={item.image} alt="" loading="lazy" />
                        <span className="choice-copy">
                          <strong>{item.name}</strong>
                          <span>{item.specialty}</span>
                        </span>
                        <span className="radio-mark"></span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2>Quando fica melhor?</h2>
                  <p>Selecione um dia e depois escolha um horário disponível.</p>

                  <div className="field-grid">
                    <label className="field">
                      Seu nome
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Como podemos chamar você?"
                        autoComplete="name"
                      />
                    </label>

                    <label className="field">
                      Celular
                      <input
                        type="tel"
                        value={phone}
                        onChange={(event) => setPhone(formatPhone(event.target.value))}
                        placeholder="(31) 99999-9999"
                        autoComplete="tel"
                      />
                    </label>
                  </div>

                  <div className="calendar-shell">
                    <div className="calendar-heading">
                      <button
                        type="button"
                        aria-label="Semana anterior"
                        disabled={weekOffset === 0}
                        onClick={() => setWeekOffset(weekOffset - 1)}
                      >
                        <ChevronLeft className="icon icon-sm" />
                      </button>

                      <span>{weekLabel()}</span>

                      <button
                        type="button"
                        aria-label="Próxima semana"
                        disabled={weekOffset === MAX_WEEK_OFFSET}
                        onClick={() => setWeekOffset(weekOffset + 1)}
                      >
                        <ChevronRight className="icon icon-sm" />
                      </button>
                    </div>

                    <div className="date-options">
                      {days.map((iso) => {
                        const closed = isDayClosed(iso)

                        return (
                          <button
                            type="button"
                            key={iso}
                            disabled={closed}
                            title={closed ? 'Fechado neste dia' : undefined}
                            className={`date-option ${date === iso ? 'selected' : ''}`}
                            onClick={() => {
                              setDate(iso)
                              setTime('')
                            }}
                          >
                            <span>{formatDate(iso, { weekday: 'short' })}</span>
                            <strong>{parseDate(iso).getDate()}</strong>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="time-title">Horários disponíveis</div>

                  {date ? (
                    <div className="time-options">
                      {times.map((item) => {
                        const unavailable = isPastSlot(date, item) || isSlotTaken(appointments, date, item, barber)

                        return (
                          <button
                            type="button"
                            key={item}
                            disabled={unavailable}
                            title={unavailable ? 'Horário indisponível' : undefined}
                            className={`time-option ${time === item ? 'selected' : ''}`}
                            onClick={() => setTime(item)}
                          >
                            {item}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <span style={{ color: '#848a82', fontSize: 10 }}>
                      Escolha uma data para ver os horários.
                    </span>
                  )}
                </>
              )}

              {step === 4 && (
                <>
                  <h2>Quase lá, {name.split(' ')[0] || 'tudo certo'}.</h2>
                  <p>Confira os detalhes antes de confirmar seu horário.</p>

                  <div style={{ padding: 18, border: '1px solid var(--line)', background: '#fff' }}>
                    <p className="summary-label">
                      <span>Serviço</span>
                      <strong>{service?.name}</strong>
                    </p>
                    <p className="summary-label">
                      <span>Profissional</span>
                      <strong>{barber === ANY_BARBER ? 'Primeiro disponível' : barber}</strong>
                    </p>
                    <p className="summary-label">
                      <span>Data</span>
                      <strong>{formatDate(date, { weekday: 'long', day: '2-digit', month: 'long' })}</strong>
                    </p>
                    <p className="summary-label">
                      <span>Horário</span>
                      <strong>{time}</strong>
                    </p>
                    <p className="summary-label">
                      <span>Cliente</span>
                      <strong>{name} · {phone}</strong>
                    </p>

                    <div className="summary-total">
                      <span>Total no local</span>
                      <strong>{money(service?.price)}</strong>
                    </div>
                  </div>

                  <p style={{ margin: '15px 0 0', color: '#818780', fontSize: 10 }}>
                    O pagamento é realizado na barbearia, após o atendimento.
                    Você poderá cancelar pelo seu painel.
                  </p>
                </>
              )}
            </div>

            <div className="booking-actions">
              <button
                type="button"
                className="button button-text"
                disabled={step === 1}
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft className="icon icon-sm" />
                Voltar
              </button>

              <button type="button" className="button button-dark" disabled={!canContinue} onClick={handleNext}>
                {step === 4 ? (
                  <>
                    Confirmar agendamento
                    <Check className="icon icon-sm" />
                  </>
                ) : (
                  <>
                    Continuar
                    <ArrowRight className="icon icon-sm" />
                  </>
                )}
              </button>
            </div>
          </div>

          <aside className="summary-card">
            <h3>Resumo do agendamento</h3>

            <img className="summary-service-img" src={service?.image || DEFAULT_IMAGE} alt="" />

            <p className="summary-label">
              <span>Serviço</span>
              <strong>{service?.name || 'Selecione um serviço'}</strong>
            </p>

            <p className="summary-label">
              <span>Profissional</span>
              <strong>{barber || 'A escolher'}</strong>
            </p>

            <p className="summary-label">
              <span>Data e horário</span>
              <strong>{date ? `${formatDate(date)} · ${time || 'horário pendente'}` : 'A escolher'}</strong>
            </p>

            <div className="summary-total">
              <span>Valor</span>
              <strong>{money(service?.price)}</strong>
            </div>

            <div className="secure-note">
              <ShieldCheck className="icon icon-sm" />
              Seus dados são usados apenas para organizar seu atendimento.
            </div>
          </aside>
        </div>

        <p className="notice">
          Protótipo acadêmico: os dados são demonstrativos e ficam salvos apenas neste navegador.
        </p>
      </div>
    </section>
  )
}

export default BookingView

