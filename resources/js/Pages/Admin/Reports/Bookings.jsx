import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Bookings({ bookings, filters, statuses }) {
  const { data, setData, get } = useForm({
    from: filters?.from || '',
    to: filters?.to || '',
    status: filters?.status || '',
  })

  const apply = (e) => { e.preventDefault(); get(route('reports.bookings'), { preserveState: true, replace: true }) }
  const exportCsv = (e) => { e.preventDefault(); get(route('reports.bookings', { ...data, export: 1 }), { preserveState: true }) }

  return (
    <AppShell>
      <Head title="Laporan Pemesanan" />

      <h1 className="text-xl font-bold mb-3">Laporan Pemesanan</h1>

      <form onSubmit={apply} className="bg-white rounded-2xl shadow p-4 mb-4 grid sm:grid-cols-5 gap-3">
        <div>
          <label className="text-sm">Dari</label>
          <input type="date" className="w-full border rounded px-3 py-2" value={data.from} onChange={e=>setData('from', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Sampai</label>
          <input type="date" className="w-full border rounded px-3 py-2" value={data.to} onChange={e=>setData('to', e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Status</label>
          <select className="w-full border rounded px-3 py-2" value={data.status} onChange={e=>setData('status', e.target.value)}>
            <option value="">Semua</option>
            {statuses.map(s=> <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button className="px-4 py-2 rounded bg-emerald-700 text-white" type="submit">Terapkan</button>
          <button onClick={exportCsv} className="px-4 py-2 rounded bg-gray-800 text-white" type="button">Export CSV</button>
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Waktu</th>
              <th className="p-3 text-left">Booking</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Rute</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {bookings.data.map(b=>(
              <tr key={b.id} className="border-t">
                <td className="p-3">{new Date(b.created_at).toLocaleString()}</td>
                <td className="p-3">{b.id.slice(0,8)}…</td>
                <td className="p-3">{b.customer?.user?.name ?? '-'}</td>
                <td className="p-3">{b.schedule?.route_from} → {b.schedule?.route_to}</td>
                <td className="p-3">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{b.status}</span>
                </td>
                <td className="p-3 text-right">Rp {Number(b.total_amount||0).toLocaleString()}</td>
              </tr>
            ))}
            {!bookings.data.length && <tr><td className="p-6 text-center text-gray-500" colSpan="6">Tidak ada data dengan filter saat ini.</td></tr>}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
