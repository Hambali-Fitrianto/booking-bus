// resources/js/Pages/Reports/Bookings.jsx
import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'

export default function Bookings({ filters, rows }){
  const { data, setData, get } = useForm({ from: filters?.from||'', to: filters?.to||'', status: filters?.status||'' })
  return (
    <div className="max-w-6xl mx-auto p-6">
      <Head title="Laporan Pemesanan" />
      <div className="bg-white p-4 rounded-2xl shadow mb-4">
        <div className="grid sm:grid-cols-4 gap-2">
          <input type="date" className="border rounded px-3 py-2" value={data.from} onChange={e=>setData('from',e.target.value)} />
          <input type="date" className="border rounded px-3 py-2" value={data.to} onChange={e=>setData('to',e.target.value)} />
          <select className="border rounded px-3 py-2" value={data.status} onChange={e=>setData('status',e.target.value)}>
            <option value="">Semua Status</option>
            {['pending','waiting_payment','paid','confirmed','checked_in','cancelled'].map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={()=>get(route('reports.bookings'))} className="px-4 py-2 rounded bg-emerald-700 text-white">Filter</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Waktu</th>
              <th className="p-2">Booking</th>
              <th className="p-2">Customer</th>
              <th className="p-2">Rute</th>
              <th className="p-2">Kursi</th>
              <th className="p-2">Total</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.data.map(b=>(
              <tr key={b.id} className="border-t">
                <td className="p-2">{b.created_at}</td>
                <td className="p-2">{b.id}</td>
                <td className="p-2">{b.customer?.user?.name}</td>
                <td className="p-2">{b.schedule?.route_from} → {b.schedule?.route_to}</td>
                <td className="p-2 text-center">{b.items_count || '-'}</td>
                <td className="p-2 text-right">Rp {Number(b.total_amount).toLocaleString()}</td>
                <td className="p-2">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
