import { useState } from 'react'
import { CalendarPlus, ChevronDown, Clock3, Menu, Scissors, UserRound } from 'lucide-react'

import { initials } from '../data'

const NAV_LINKS = [
  { section: 'servicos', label: 'Serviços' },
  { section: 'profissionais', label: 'Profissionais' },
  { section: 'sobre', label: 'Sobre' },
  { section: 'contato', label: 'Contato' }
]

function Header({ currentView = 'home', user = null, onNavigate, onAction, onScroll }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNavigate(view) {
    setMenuOpen(false)
    onNavigate?.(view)
  }

  function handleAction(action) {
    setMenuOpen(false)
    onAction?.(action)
  }

  function handleScroll(event, section) {
    event.preventDefault()
    setMenuOpen(false)
    onScroll?.(section)
  }

  return (
    <>
      <div className="topline">
        <span>
          <Clock3 className="icon icon-sm" />
          Ter a sáb, das 9h às 20h
          <span aria-hidden="true"> · </span>
          Rua dos Barbeiros, 125
        </span>
      </div>

      <header className="site-header">
        <div className="wrap header-inner">
          <a
            className="brand"
            href="#inicio"
            aria-label="Barbearia, página inicial"
            onClick={(event) => {
              event.preventDefault()
              handleNavigate('home')
            }}
          >
            <span className="brand-mark">
              <Scissors className="icon" />
            </span>

            <span className="brand-name">
              BARBEARIA
              <small>ESTILO & TRADIÇÃO</small>
            </span>
          </a>

          <nav className={`main-nav ${menuOpen ? 'open' : ''}`} id="mainNav" aria-label="Navegação principal">
            <a
              href="#inicio"
              className={currentView === 'home' ? 'active' : ''}
              onClick={(event) => {
                event.preventDefault()
                handleNavigate('home')
              }}
            >
              Início
            </a>

            {NAV_LINKS.map((link) => (
              <a
                key={link.section}
                href={`#${link.section}`}
                onClick={(event) => handleScroll(event, link.section)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            {!user && (
              <button type="button" className="button button-light" onClick={() => handleAction('login')}>
                <UserRound className="icon icon-sm" />
                Entrar
              </button>
            )}

            {user && (
              <button type="button" className="user-chip visible" onClick={() => handleAction('dashboard')}>
                <span className="avatar">{initials(user.name)}</span>
                <span>{user.name.split(' ')[0]}</span>
                <ChevronDown className="icon icon-sm" />
              </button>
            )}

            <button type="button" className="button button-dark" onClick={() => handleNavigate('booking')}>
              <CalendarPlus className="icon icon-sm" />
              Agendar
            </button>

            <button
              type="button"
              className="mobile-toggle"
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              aria-controls="mainNav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu className="icon" />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header

