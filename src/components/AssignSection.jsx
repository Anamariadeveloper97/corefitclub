import React, { useEffect, useState } from 'react'

const todayISO = () => new Date().toISOString().slice(0, 10)

export default function AssignSection({ clients, plans, onAssign, memberships, onCancel }) {
  const [clientId, setClientId] = useState('')
  const [planId, setPlanId] = useState(plans[0]?.id || '')
  const [startDate, setStartDate] = useState(todayISO())

  useEffect(() => setPlanId(plans[0]?.id || ''), [plans])

  const submit = (e) => {
    e.preventDefault()
    if (!clientId || !planId) return alert('Seleccione cliente y plan')
    onAssign({ clientId, planId, startDate })
    setClientId('')
  }

  return (
    <div>
      <h2 className="text-lg font-semibold">Asignar Membresía</h2>
      <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3">
        <select value={clientId} onChange={(e) => setClientId(e.target.value)} className="px-3 py-2 rounded-lg border">
          <option value="">-- Seleccione cliente --</option>
          {clients.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
        </select>
        <select value={planId} onChange={(e) => setPlanId(e.target.value)} className="px-3 py-2 rounded-lg border">
          {plans.map((p) => <option key={p.id} value={p.id}>{p.name} — ${p.price}</option>)}
        </select>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="px-3 py-2 rounded-lg border" />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg" type="submit">Asignar</button>
        </div>
      </form>

      <div className="mt-6">
        <h3 className="font-semibold">Membresías</h3>
        <div className="mt-2 space-y-2">
          {memberships.length === 0 && <p className="text-sm text-gray-500">No hay membresías asignadas.</p>}
          {memberships.map((m) => (
            <div key={m.id} className="p-3 border rounded-lg flex justify-between items-center">
              <div>
                <div className="font-medium">Cliente: {m.clientId}</div>
                <div className="text-sm text-gray-500">Plan: {m.planId} • {m.startDate} → {m.endDate}</div>
              </div>
              <div className="flex gap-2">
                {m.active ? <button onClick={() => onCancel(m.id)} className="px-3 py-1 rounded-lg bg-yellow-500 text-white">Cancelar</button> : <div className="text-sm text-gray-400">Inactiva</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}