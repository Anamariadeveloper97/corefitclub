import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ClientsSection from './components/ClientsSection'
import PlansSection from './components/PlansSection'
import AssignSection from './components/AssignSection'
import QuickPanel from './components/QuickPanel'

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const todayISO = () => new Date().toISOString().slice(0, 10)

const LS_KEYS = {
  CLIENTS: 'gym_clients',
  PLANS: 'gym_plans',
  MEMBERS: 'gym_memberships',
}

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch (e) {
      return initial
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(state)), [key, state])
  return [state, setState]
}

const defaultPlans = [
  { id: 'plan_basic', name: 'Mensual Básico', price: 30, durationDays: 30, perks: ['Acceso libre', '1 clase grupal'] },
  { id: 'plan_premium', name: 'Trimestral Premium', price: 80, durationDays: 90, perks: ['Acceso 24/7', '3 clases mensuales', 'Entrenamiento inicial'] },
  { id: 'plan_vip', name: 'Anual VIP', price: 280, durationDays: 365, perks: ['Entrenador personal 4 sesiones', 'Acceso VIP'] },
]

const starterClients = [
  { id: uid(), name: 'Carlos Gómez', phone: '3001234567', email: 'carlos@example.com', notes: 'Prefiere mañanas' },
  { id: uid(), name: 'María Ruiz', phone: '3119876543', email: 'maria@example.com', notes: 'Interesada en clases de fuerza' },
]

export default function App() {
  const [plans, setPlans] = useLocalStorage(LS_KEYS.PLANS, defaultPlans)
  const [clients, setClients] = useLocalStorage(LS_KEYS.CLIENTS, starterClients)
  const [memberships, setMemberships] = useLocalStorage(LS_KEYS.MEMBERS, [])

  const [view, setView] = useState('dashboard')
  const [query, setQuery] = useState('')

  const addClient = (c) => setClients((s) => [{ id: uid(), ...c }, ...s])
  const updateClient = (id, patch) => setClients((s) => s.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  const deleteClient = (id) => {
    setClients((s) => s.filter((c) => c.id !== id))
    setMemberships((m) => m.filter((mm) => mm.clientId !== id))
  }

  const addPlan = (p) => setPlans((s) => [{ id: uid(), ...p }, ...s])
  const updatePlan = (id, patch) => setPlans((s) => s.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  const deletePlan = (id) => {
    setPlans((s) => s.filter((p) => p.id !== id))
    setMemberships((m) => m.filter((mm) => mm.planId !== id))
  }

  const assignMembership = ({ clientId, planId, startDate }) => {
    const plan = plans.find((p) => p.id === planId)
    if (!plan) return
    const start = startDate || todayISO()
    const end = new Date(new Date(start).getTime() + plan.durationDays * 24 * 60 * 60 * 1000)
    const membership = {
      id: uid(),
      clientId,
      planId,
      startDate: start,
      endDate: end.toISOString().slice(0, 10),
      pricePaid: plan.price,
      active: true,
    }
    setMemberships((s) => [membership, ...s])
  }

  const cancelMembership = (id) => setMemberships((s) => s.map((m) => (m.id === id ? { ...m, active: false } : m)))

  const filteredClients = clients.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || (c.phone || '').includes(query))

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <Header onNavigate={setView} active={view} />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-5">
            {view === 'dashboard' && (
              <Dashboard clients={clients} plans={plans} memberships={memberships} onAssign={() => setView('assign')} />
            )}

            {view === 'clients' && (
              <ClientsSection
                clients={filteredClients}
                onAdd={addClient}
                onUpdate={updateClient}
                onDelete={deleteClient}
                query={query}
                setQuery={setQuery}
              />
            )}

            {view === 'plans' && (
              <PlansSection plans={plans} onAdd={addPlan} onUpdate={updatePlan} onDelete={deletePlan} />
            )}

            {view === 'assign' && (
              <AssignSection clients={clients} plans={plans} onAssign={assignMembership} memberships={memberships} onCancel={cancelMembership} />
            )}
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <QuickPanel
              clients={clients}
              plans={plans}
              memberships={memberships}
              onNavigate={setView}
            />
          </div>
        </div>

        <footer className="mt-6 text-center text-sm text-gray-500">GymApp • Demo local • Puedes pedir integración con backend o pagos.</footer>
      </div>
    </div>
  )
}