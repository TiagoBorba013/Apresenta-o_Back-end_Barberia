import { useCallback, useEffect, useRef, useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import HomeView from './components/HomeView'
import BookingView from './components/BookingView'
import LoginView from './components/LoginView'
import DashboardView from './components/DashboardView'
import { Toast } from './components/ui'
import { STATUS, STORAGE_KEYS, loadUser } from './data'

const API_URL = import.meta.env.VITE_API_URL ?? '';

function mapStatusFromDB(status) {
  if (status === 'AGENDADO') return STATUS.CONFIRMED
  if (status === 'CONCLUIDO') return STATUS.DONE
  if (status === 'CANCELADO') return STATUS.CANCELLED
  return status || STATUS.CONFIRMED
}

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [user, setUser] = useState(loadUser)
  const [appointments, setAppointments] = useState([])
  const [toast, setToast] = useState({ message: '', visible: false })

  const toastTimer = useRef(null)
  const pendingScroll = useRef(null)

  const showToast = useCallback((message) => {
    setToast({ message, visible: true })

    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => {
      setToast((current) => ({ ...current, visible: false }))
    }, 3200)
  }, [])

  
  const fetchAppointments = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/agendamentos`)
      if (!response.ok) return
      const data = await response.json()
      setAppointments(
        data.map((item) => ({
          ...item,
          price: Number(item.price || 0),
          status: mapStatusFromDB(item.status)
        }))
      )
    } catch (error) {
      console.error('Erro ao carregar agendamentos da API:', error)
    }
  }, [])

  useEffect(() => {
    fetchAppointments()
  }, [fetchAppointments])

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEYS.user)
    }
  }, [user])

  useEffect(() => {
    const section = pendingScroll.current

    if (section && currentView === 'home') {
      pendingScroll.current = null
      requestAnimationFrame(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [currentView])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  function goTo(view) {
    setCurrentView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleNavigate(view) {
    goTo(view === 'dashboard' && !user ? 'login' : view)
  }

  function handleAction(action) {
    if (action === 'login') handleNavigate('login')
    if (action === 'dashboard') handleNavigate('dashboard')
  }

  function handleScroll(section) {
    const element = document.getElementById(section)

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      return
    }

    pendingScroll.current = section
    setCurrentView('home')
  }

  function handleLogin(loggedUser) {
    setUser(loggedUser)
    goTo('dashboard')
  }

  function handleLogout() {
    setUser(null)
    goTo('home')
    showToast('Você saiu da sua conta.')
  }

  
  async function handleBooking(booking) {
    const client = user?.name || booking.name

    try {
      const response = await fetch(`${API_URL}/api/agendamentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cliente_nome: client,
          cliente_telefone: booking.phone || '(31) 99999-9999',
          data_agendamento: booking.date,
          horario: booking.time,
          barbeiro_nome: booking.barber,
          servico_nome: booking.service.name
        })
      })

      const result = await response.json()

      if (!response.ok) {
        showToast(result.erro || 'Não foi possível concluir o agendamento.')
        return
      }

      await fetchAppointments()

      if (!user) {
        setUser({ name: client, email: '', role: 'cliente' })
      }

      goTo('dashboard')
      showToast('Horário confirmado e salvo no banco de dados!')
    } catch (error) {
      console.error('Erro ao salvar agendamento:', error)
      showToast('Erro de conexão com o servidor (porta 3000).')
    }
  }

  async function updateStatus(id, status) {
    try {
      await fetch(`${API_URL}/api/agendamentos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      await fetchAppointments()
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
    }
  }

  function handleCancel(id) {
    updateStatus(id, STATUS.CANCELLED)
    showToast('Agendamento cancelado no banco.')
  }

  function handleStatus(id, status) {
    updateStatus(id, status)
    showToast(status === STATUS.DONE ? 'Atendimento finalizado.' : 'Atendimento iniciado.')
  }

  return (
    <>
      <Header
        currentView={currentView}
        user={user}
        onNavigate={handleNavigate}
        onAction={handleAction}
        onScroll={handleScroll}
      />

      {currentView === 'home' && <HomeView onNavigate={handleNavigate} onScroll={handleScroll} />}

      {currentView === 'booking' && (
        <BookingView
          user={user}
          appointments={appointments}
          onComplete={handleBooking}
          onToast={showToast}
        />
      )}

      {currentView === 'login' && (
        <LoginView onLogin={handleLogin} onNavigate={handleNavigate} onToast={showToast} />
      )}

      {currentView === 'dashboard' && user && (
        <DashboardView
          user={user}
          appointments={appointments}
          onLogout={handleLogout}
          onNavigate={handleNavigate}
          onCancel={handleCancel}
          onStatus={handleStatus}
          onToast={showToast}
        />
      )}

      {currentView !== 'login' && currentView !== 'dashboard' && (
        <Footer onNavigate={handleNavigate} onScroll={handleScroll} />
      )}

      <Toast message={toast.message} visible={toast.visible} />
    </>
  )
}

export default App
