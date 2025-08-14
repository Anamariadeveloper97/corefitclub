import React, { useEffect, useState } from 'react'

export default function ClientsSection({ clients, onAdd, onUpdate, onDelete, query, setQuery }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => setForm({ name: '', phone: '', email: '', notes: '' }), [editingId])

  const submit = (e) => {
    e.preventDefault()
    if (editingId) {
      onUpdate(editingId, form)
      setEditingId(null)
    } else {
      onAdd(form)
    }
    setForm({ name: '', phone: '', email: '', notes: '' })
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Clientes</h2>
        <div className="w-1/3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nombre o teléfono" className="w-full px-3 py-2 rounded-lg border" />
        </div>
      </div>

      <form onSubmit={submit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nombre" className="px-3 py-2 rounded-lg border" />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Teléfono" className="px-3 py-2 rounded-lg border" />
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="px-3 py-2 rounded-lg border" />
        <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notas" className="px-3 py-2 rounded-lg border" />

        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{editingId ? 'Guardar' : 'Agregar'}</button>
          {editingId && <button type="button" onClick={() => setEditingId(null)} className="px-4 py-2 rounded-lg border">Cancelar</button>}
        </div>
      </form>

      <div className="mt-4 space-y-3">
        {clients.length === 0 && <p className="text-sm text-gray-500">No hay clientes aún.</p>}
        {clients.map((c) => (
          <div key={c.id} className="p-3 border rounded-lg flex justify-between items-center">
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-gray-500">{c.phone} • {c.email}</div>
              <div className="text-sm text-gray-400">{c.notes}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setEditingId(c.id); setForm({ name: c.name, phone: c.phone, email: c.email, notes: c.notes }) }} className="px-3 py-1 rounded-lg border">Editar</button>
              <button onClick={() => onDelete(c.id)} className="px-3 py-1 rounded-lg bg-red-500 text-white">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}