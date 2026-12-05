import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck2,
  Check,
  Clock3,
  MapPin,
  Scissors,
  Star
} from 'lucide-react'

import { barbers, money, services } from '../data'

function HomeView({ onNavigate, onScroll }) {
  function handleScroll(event, section) {
    event.preventDefault()
    onScroll?.(section)
  }

  return (
    <section className="view active" id="view-home">

      <section className="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1800&q=90"
          alt="Interior de uma barbearia clássica"
        />

        <div className="hero-content">
          <span className="eyebrow">Desde 2014 · Belo Horizonte</span>

          <h1>
            Seu estilo,
            <br />
            <em>nossa paixão.</em>
          </h1>

          <p className="hero-copy">
            Mais do que um corte. Um momento seu, com técnica,
            cuidado e a conversa que faz bem.
          </p>

          <div className="hero-actions">
            <button
              className="button button-lime"
              onClick={() => onNavigate?.('booking')}
            >
              Escolher meu horário
              <ArrowUpRight className="icon icon-sm" />
            </button>

            <a
              className="hero-link"
              href="#servicos"
              onClick={(event) => handleScroll(event, 'servicos')}
            >
              Conheça os serviços
              <ArrowDown className="icon icon-sm" />
            </a>
          </div>

          <div className="hero-note">
            <div className="avatar-stack">
              <span>MA</span>
              <span>LC</span>
              <span>JP</span>
              <span>+8</span>
            </div>

            <span>
              <strong>12 profissionais</strong>
              <br />
              prontos para receber você
            </span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="wrap trust-inner">
          <div className="trust-item">
            <CalendarCheck2 className="icon" />
            <span>
              <strong>Agendamento fácil</strong>
              Escolha seu horário online
            </span>
          </div>

          <div className="trust-item">
            <BadgeCheck className="icon" />
            <span>
              <strong>Profissionais experientes</strong>
              Trabalho feito com cuidado
            </span>
          </div>

          <div className="trust-item">
            <MapPin className="icon" />
            <span>
              <strong>Bem no centro</strong>
              Fácil de chegar, bom de ficar
            </span>
          </div>

          <div className="trust-item">
            <Star className="icon" />
            <span>
              <strong>4,9 de avaliação</strong>
              Mais de 800 clientes atendidos
            </span>
          </div>
        </div>
      </section>

      <section className="section" id="servicos">
        <div className="wrap">
          <div className="section-top">
            <div>
              <div className="section-kicker">O que fazemos</div>
              <h2>
                Um bom cuidado
                <br />
                começa pelo detalhe.
              </h2>
              <p className="section-desc">
                Serviços pensados para você sair daqui se sentindo bem.
                Escolha o seu e reserve um horário.
              </p>
            </div>

            <button
              className="button button-light"
              onClick={() => onNavigate?.('booking')}
            >
              Ver horários
              <ArrowRight className="icon icon-sm" />
            </button>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.id}>
                <div className="service-photo">
                  <img src={service.image} alt={service.name} loading="lazy" />
                  <span className="service-index">
                    0{index + 1}
                  </span>
                </div>

                <div className="service-info">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>

                  <div className="service-meta">
                    <strong>{money(service.price)}</strong>
                    <span>
                      <Clock3 className="icon icon-sm" />
                      {service.duration} min
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-band" id="sobre">
        <img
          className="feature-image"
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=85"
          alt="Barbeiro cuidando dos detalhes de um corte"
          loading="lazy"
        />

        <div className="feature-copy">
          <div className="section-kicker" style={{ color: 'var(--lime)' }}>
            A casa é sua
          </div>

          <h2>
            Uma pausa na correria.
            <br />
            Um corte à sua altura.
          </h2>

          <p>
            A gente acredita que o melhor resultado vem de ouvir primeiro.
            Aqui, cada atendimento tem tempo, atenção e um profissional
            que entende o que combina com você.
          </p>

          <ul className="feature-list">
            <li>
              <Check className="icon icon-sm" />
              Atendimento com hora marcada
            </li>
            <li>
              <Check className="icon icon-sm" />
              Produtos selecionados para cada tipo de cabelo
            </li>
            <li>
              <Check className="icon icon-sm" />
              Um espaço confortável, sem pressa
            </li>
          </ul>

          <button
            className="button button-lime"
            onClick={() => onNavigate?.('booking')}
          >
            Venha conhecer
            <ArrowUpRight className="icon icon-sm" />
          </button>
        </div>
      </section>

      <section className="section section-white" id="profissionais">
        <div className="wrap">
          <div className="section-top">
            <div>
              <div className="section-kicker">Quem cuida de você</div>
              <h2>Boas mãos. Boa conversa.</h2>
              <p className="section-desc">
                Gente que gosta do que faz e sabe que cada cliente
                tem seu próprio estilo.
              </p>
            </div>

            <button
              className="button button-light"
              onClick={() => onNavigate?.('booking')}
            >
              Agendar com a equipe
              <ArrowRight className="icon icon-sm" />
            </button>
          </div>

          <div className="barber-grid">
            {barbers.map((barber) => (
              <article className="barber-card" key={barber.id}>
                <img src={barber.image} alt={barber.name} loading="lazy" />

                <div>
                  <h3>{barber.name}</h3>
                  <p>{barber.specialty}</p>

                  <div className="barber-stars">
                    <Star className="icon icon-sm" />
                    {barber.rating}
                    <span>·</span>
                    <Scissors className="icon icon-sm" />
                    Profissional
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}

export default HomeView
