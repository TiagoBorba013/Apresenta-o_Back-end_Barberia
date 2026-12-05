import { Scissors } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

function Footer({ onNavigate, onScroll }) {
  function handleScroll(event, section) {
    event.preventDefault()
    onScroll?.(section)
  }

  return (
    <footer className="footer" id="contato">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-about">
            <a
              className="brand"
              href="#inicio"
              onClick={(event) => {
                event.preventDefault()
                onNavigate?.('home')
              }}
            >
              <span className="brand-mark">
                <Scissors className="icon" />
              </span>

              <span className="brand-name" style={{ color: 'white' }}>
                BARBEARIA
                <small style={{ color: 'rgba(255,255,255,.62)' }}>ESTILO & TRADIÇÃO</small>
              </span>
            </a>

            <p>
              Um espaço para cuidar do visual, encontrar os amigos
              e sair de bem com o espelho.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h3>Encontre a gente</h3>
              <span>Rua dos Barbeiros, 125</span>
              <span>Centro · Belo Horizonte, MG</span>
              <span>(31) 3333-2040</span>
            </div>

            <div>
              <h3>Funcionamento</h3>
              <span>Terça a sexta · 9h às 20h</span>
              <span>Sábado · 9h às 18h</span>
              <span>Domingo e segunda · fechado</span>
            </div>

            <div>
              <h3>Atalhos</h3>

              <a href="#servicos" onClick={(event) => handleScroll(event, 'servicos')}>
                Serviços
              </a>

              <a href="#profissionais" onClick={(event) => handleScroll(event, 'profissionais')}>
                Profissionais
              </a>

              <a
                href="#agendamento"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate?.('booking')
                }}
              >
                Agendar horário
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} Barbearia, seu corte minha alegria</span>
          <span>Feito com amor em Itaúna.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer

