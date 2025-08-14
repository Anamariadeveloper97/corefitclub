import React from 'react'

function StatCard({ title, value }) {
  return (
    <div className="p-4 rounded-xl border flex flex-col">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
    </div>
  )
}

export default function Dashboard({ clients, plans, memberships, onAssign }) {
  const activeCount = memberships.filter((m) => m.active && new Date(m.endDate) >= new Date()).length
  const expiringSoon = memberships.filter((m) => {
    const daysLeft = (new Date(m.endDate) - new Date()) / (1000 * 60 * 60 * 24)
    return m.active && daysLeft <= 7 && daysLeft >= 0
  })

  const revenue = memberships.reduce((s, m) => s + (m.pricePaid || 0), 0)

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Resumen</h2>
        <div className="flex gap-2 items-center">
          <button onClick={onAssign} className="px-4 py-2 rounded-lg bg-green-500 text-white">Asignar Membresía</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Clientes" value={clients.length} />
        <StatCard title="Membresías activas" value={activeCount} />
        <StatCard title="Ingresos (total)" value={`$${revenue}`} />
      </div>

      <div className="mt-6">
        <h3 className="font-semibold">Membresías por vencer (7 días)</h3>
        <div className="mt-2 space-y-2">
          {expiringSoon.length === 0 ? <p className="text-sm text-gray-500">No hay miembros por vencer pronto.</p> : expiringSoon.map((m) => (
            <div key={m.id} className="p-3 border rounded-lg flex justify-between items-center">
              <div>
                <div className="font-medium">{m.clientId}</div>
                <div className="text-sm text-gray-500">Termina: {m.endDate}</div>
              </div>
              <div className="text-sm text-gray-700">Plan: {m.planId}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}