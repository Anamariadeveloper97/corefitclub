import React from 'react'

function NavBtn({ children, onClick, active }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-lg font-medium ${active ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}>
      {children}
    </button>
  )
}

export default function Header({ onNavigate, active }) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-gradient-to-br from-indigo-600 to-pink-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg">GY</div>
        <div>
          <h1 className="text-2xl font-bold">Core Fit Club — Gestión de gimnasio</h1>
          <p className="text-sm text-gray-500">Interfaz viva e intuitiva • Clientes, planes y membresías</p>
        </div>
      </div>

      <nav className="flex items-center gap-3">
        <NavBtn onClick={() => onNavigate('dashboard')} active={active === 'dashboard'}>Dashboard</NavBtn>
        <NavBtn onClick={() => onNavigate('clients')} active={active === 'clients'}>Clientes</NavBtn>
        <NavBtn onClick={() => onNavigate('plans')} active={active === 'plans'}>Planes</NavBtn>
        <NavBtn onClick={() => onNavigate('assign')} active={active === 'assign'}>Asignar</NavBtn>
      </nav>
    </header>
  )
}