

export const services = [
  {
    id: 'corte',
    name: 'Corte masculino',
    description: 'Clássico, degradê ou do seu jeito.',
    price: 45,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=750&q=80'
  },
  {
    id: 'barba',
    name: 'Barba',
    description: 'Desenho, toalha quente e cuidado.',
    price: 30,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=750&q=80'
  },
  {
    id: 'combo',
    name: 'Corte + barba',
    description: 'O cuidado completo, sem pressa.',
    price: 68,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=750&q=80'
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    description: 'Acabamento natural e preciso.',
    price: 20,
    duration: 20,
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=750&q=80'
  }
]

export const barbers = [
  {
    id: 'joao',
    name: 'João Silva',
    specialty: 'Cortes clássicos e degradê',
    rating: '4,9',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80'
  },
  {
    id: 'carlos',
    name: 'Carlos Lima',
    specialty: 'Barba e visagismo',
    rating: '5,0',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=180&q=80'
  },
  {
    id: 'pedro',
    name: 'Pedro Santos',
    specialty: 'Cortes modernos',
    rating: '4,8',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80'
  }
]

export const ANY_BARBER = 'Qualquer profissional'

export const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

export const STATUS = {
  CONFIRMED: 'Confirmado',
  IN_PROGRESS: 'Em atendimento',
  DONE: 'Concluído',
  CANCELLED: 'Cancelado'
}

export const STORAGE_KEYS = {
  user: 'barbeariaUser',
  appointments: 'barbeariaAppointments'
}



export function money(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0)
}

export function toISODate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-')
}

export function addDays(offset, from = new Date()) {
  const date = new Date(from)
  date.setDate(date.getDate() + offset)
  return toISODate(date)
}

export function parseDate(iso) {
  return new Date(`${iso}T12:00:00`)
}

export function formatDate(iso, options = { day: '2-digit', month: 'short' }) {
  if (!iso) return 'A escolher'
  return parseDate(iso).toLocaleDateString('pt-BR', options).replace('.', '')
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 2) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}




export function isDayClosed(iso) {
  const day = parseDate(iso).getDay()
  return day === 0 || day === 1
}

export function timesForDate(iso) {
  if (iso && parseDate(iso).getDay() === 6) return TIMES.filter((time) => time < '18:00')
  return TIMES
}

export function isPastSlot(iso, time) {
  const now = new Date()
  if (iso !== toISODate(now)) return false

  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes <= now.getHours() * 60 + now.getMinutes()
}


export function isSlotTaken(appointments, date, time, barber) {
  const active = appointments.filter(
    (item) => item.date === date && item.time === time && item.status !== STATUS.CANCELLED
  )

  if (!barber || barber === ANY_BARBER) {
    return barbers.every((b) => active.some((item) => item.barber === b.name))
  }

  return active.some((item) => item.barber === barber)
}

export function firstFreeBarber(appointments, date, time) {
  return barbers.find((b) => !isSlotTaken(appointments, date, time, b.name))?.name
}

export function byDateTime(a, b) {
  return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
}



function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function seedAppointments() {
  return [
    { id: 1, client: 'João Silva', service: 'Corte + barba', barber: 'Carlos Lima', date: addDays(2), time: '10:00', price: 68, status: STATUS.CONFIRMED },
    { id: 2, client: 'Pedro Santos', service: 'Corte masculino', barber: 'João Silva', date: addDays(3), time: '14:00', price: 45, status: STATUS.CONFIRMED },
    { id: 3, client: 'Lucas Alves', service: 'Barba', barber: 'Pedro Santos', date: addDays(4), time: '15:00', price: 30, status: STATUS.CONFIRMED },
    { id: 4, client: 'Rafael Souza', service: 'Corte masculino', barber: 'João Silva', date: addDays(0), time: '18:00', price: 45, status: STATUS.CONFIRMED }
  ]
}

export function loadUser() {
  return readStorage(STORAGE_KEYS.user, null)
}

export function loadAppointments() {
  const saved = readStorage(STORAGE_KEYS.appointments, null)
  const list = Array.isArray(saved) && saved.length > 0 ? saved : seedAppointments()

  
  return list.map((item) => ({
    ...item,
    price: item.price ?? services.find((service) => service.name === item.service)?.price ?? 0
  }))
}

