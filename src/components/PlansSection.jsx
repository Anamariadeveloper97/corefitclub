
import React, { useEffect, useState } from 'react'

export default function PlansSection({ plans, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState({ name: '', price: 0, durationDays: 30, perks: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => { if (!editing) setForm({ name: '', price: 0, durationDays: 30, perks: '' }) }, [editing])

  const submit = (e) => {
    e.preventDefault()
    const payload = { name: form.name, price: Number(form.price), durationDays: Number(form.durationDays), perks: form.perks.split(',').map((p) => p.trim()).filter(Boolean) }
    if (editing) onUpdate(editing, payload), setEditing(null)
    else onAdd(payload)
    setForm({ name: '', price: 0, durationDays: 30, perks: '' })
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Planes y precios</h2>
      </div>

      <form onSubmit={submit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nombre plan" className="px-3 py-2 rounded-lg border" required />
        <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Precio (USD)" className="px-3 py-2 rounded-lg border" required />
        <input value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: e.target.value })} placeholder="Duración (días)" className="px-3 py-2 rounded-lg border" required />
        <input value={form.perks} onChange={(e) => setForm({ ...form, perks: e.target.value })} placeholder="Beneficios (separar por comas)" className="px-3 py-2 rounded-lg border" />

        <div className="md:col-span-2 flex gap-2">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg" type="submit">{editing ? 'Guardar' : 'Agregar Plan'}</button>
          {editing && <button onClick={() => setEditing(null)} type="button" className="px-4 py-2 rounded-lg border">Cancelar</button>}
        </div>
      </form>

      <div className="mt-4 space-y-3">
        {plans.map((p) => (
          <div key={p.id} className="p-3 border rounded-lg flex justify-between items-center">
            <div>
              <div className="font-medium">{p.name} — ${p.price}</div>
              <div className="text-sm text-gray-500">Duración: {p.durationDays} días • {p.perks?.join(' • ')}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setEditing(p.id); setForm({ name: p.name, price: p.price, durationDays: p.durationDays, perks: p.perks?.join(', ') }) }} className="px-3 py-1 rounded-lg border">Editar</button>
              <button onClick={() => onDelete(p.id)} className="px-3 py-1 rounded-lg bg-red-500 text-white">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}