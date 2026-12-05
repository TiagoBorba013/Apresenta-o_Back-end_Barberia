import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, Scissors } from 'lucide-react'
import { formatPhone } from '../data'

const API_URL = import.meta.env.VITE_API_URL ?? '';
const ROLES = ['cliente', 'barbeiro', 'gestor']

function LoginView({ onLogin, onNavigate, onToast }) {
  const [mode, setMode] = useState('login') 
  const [role, setRole] = useState('cliente')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim() || !password.trim() || (mode === 'register' && !name.trim())) {
      onToast?.('Preencha todos os campos obrigatórios.')
      return
    }

    try {
      if (mode === 'register') {
        const res = await fetch(`${API_URL}/api/agendamentos/cadastro`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome: name, email, telefone: phone, senha: password })
        })
        const data = await res.json()
        if (!res.ok) {
          onToast?.(data.erro || 'Erro ao criar conta.')
          return
        }
        onToast?.('Conta criada e salva no banco de dados!')
        onLogin?.(data)
        return
      }

      
      const res = await fetch(`${API_URL}/api/agendamentos/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha: password })
      })
      const data = await res.json()
      if (!res.ok) {
        onToast?.(data.erro || 'E-mail ou senha inválidos.')
        return
      }
      onLogin?.(data)
    } catch {
      onToast?.('Erro de conexão com o servidor (porta 3000).')
    }
  }

  return (
    <section className="view active" id="view-login">
      <div className="login-page">
        <div className="login-shell">
          <div className="login-aside">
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

            <div>
              <h2>{mode === 'login' ? 'Bom ter você por aqui.' : 'Crie sua conta.'}</h2>
              <p>
                {mode === 'login'
                  ? 'Entre na sua conta e deixe a gente cuidar do resto.'
                  : 'Cadastre-se para agendar e acompanhar seus horários.'}
              </p>
            </div>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <h1>{mode === 'login' ? 'Acesse sua conta' : 'Criar nova conta'}</h1>
            <p>{mode === 'login' ? 'Entre para acompanhar seus horários.' : 'Preencha seus dados abaixo.'}</p>

            {mode === 'login' && (
              <div className="role-tabs" role="tablist" aria-label="Tipo de acesso">
                {ROLES.map((item) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === item}
                    key={item}
                    className={`role-tab ${role === item ? 'selected' : ''}`}
                    onClick={() => setRole(item)}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            )}

            <div className="login-fields">
              {mode === 'register' && (
                <>
                  <label className="field">
                    Nome completo
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Seu nome"
                      required
                    />
                  </label>

                  <label className="field">
                    Celular
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(formatPhone(event.target.value))}
                      placeholder="(31) 99999-9999"
                    />
                  </label>
                </>
              )}

              <label className="field">
                E-mail
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="voce@email.com"
                  required
                  autoComplete="email"
                />
              </label>

              <label className="field">
                Senha
                <span className="password-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Sua senha"
                    required
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="icon icon-sm" /> : <Eye className="icon icon-sm" />}
                  </button>
                </span>
              </label>
            </div>

            <button className="button button-dark login-submit" type="submit">
              {mode === 'login' ? 'Entrar' : 'Criar conta'}
              <ArrowRight className="icon icon-sm" />
            </button>

            <div className="login-bottom">
              <span>
                {mode === 'login' ? 'Novo por aqui? ' : 'Já tem uma conta? '}
                <button
                  type="button"
                  className="link-button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                >
                  {mode === 'login' ? 'Criar conta' : 'Fazer login'}
                </button>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default LoginView
