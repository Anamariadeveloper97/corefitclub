import React from 'react'

export default function QuickPanel({ clients, plans, memberships, onNavigate }) {
  const recent = memberships.slice(0, 5)
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Panel rápido</h3>
        <button onClick={() => onNavigate('clients')} className="text-sm text-indigo-600">Ver todos</button>
      </div>

      <div className="mt-4 space-y-3">
        <div className="p-3 border rounded-lg">
          <div className="text-sm text-gray-500">Clientes totales</div>
          <div className="text-xl font-bold">{clients.length}</div>
        </div>

        <div className="p-3 border rounded-lg">
          <div className="text-sm text-gray-500">Planes</div>
          <div className="text-xl font-bold">{plans.length}</div>
        </div>

        <div className="p-3 border rounded-lg">
          <div className="text-sm text-gray-500">Membresías recientes</div>
          <div className="text-sm mt-2">{recent.length === 0 ? '—' : recent.map((r) => `${r.clientId} (${r.startDate})`).join(' • ')}</div>
        </div>
      </div>

      <div className="mt-6 text-xs text-gray-500">Demo local — para producción pide integración con base de datos, autenticación y pasarela de pagos.</div>
    </div>
  )
}