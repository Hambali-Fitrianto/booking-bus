import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function MyBookings({ bookings, filters, statuses }) {
  const { data, setData, get } = useForm({
    status: filters?.status || ''
  })

  const apply = (e) => {
    e.preventDefault()
    get(route('bookings.index'), { preserveState: true, replace: true })
  }

  const reset = () => {
    setData('status','')
    get(route('bookings.index'), { preserveState: true, replace: true })
  }

  return (
    <AppShell>
      <Head title="Pesanan Saya" />

      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Pesanan Saya</h1>
        <p className="text-sm text-gray-600 mt-1">Lihat status pemesanan, upload bukti, dan cetak invoice.</p>
      </div>

      <form onSubmit={apply} className="bg-white rounded-2xl shadow p-4 mb-4 flex items-end gap-3">
        <div>
          <label className="text-sm">Status</label>
          <select
            className="w-48 border rounded px-3 py-2"
            value={data.status}
            onChange={(e)=>setData('status', e.target.value)}
          >
            <option value="">Semua</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button className="px-4 py-2 rounded bg-emerald-700 text-white" type="submit">Terapkan</button>
        <button type="button" onClick={reset} className="px-4 py-2 rounded bg-gray-100">Reset</button>
      </form>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Waktu</th>
              <th className="p-3 text-left">Rute</th>
              <th className="p-3">Jadwal</th>
              <th className="p-3">Kursi</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Total</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {bookings.data.map(b => (
              <tr key={b.id} className="border-t">
                <td className="p-3">{new Date(b.created_at).toLocaleString()}</td>
                <td className="p-3">{b.schedule?.route_from} → {b.schedule?.route_to}</td>
                <td className="p-3 text-center">{b.schedule?.depart_date} • {b.schedule?.depart_time}</td>
                <td className="p-3 text-center">{b.items?.length ?? 0}</td>
                <td className="p-3 text-center">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{b.status}</span>
                </td>
                <td className="p-3 text-right">Rp {Number(b.total_amount||0).toLocaleString()}</td>
                <td className="p-3 text-right">
                  <div className="inline-flex gap-2">
                    <Link
                      href={route('bookings.confirm', b.id)}
                      className="px-3 py-1 rounded bg-emerald-600 text-white"
                    >
                      Konfirmasi
                    </Link>
                    <Link
                      href={route('bookings.invoice', b.id)}
                      className="px-3 py-1 rounded bg-gray-800 text-white"
                    >
                      Invoice
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {!bookings.data.length && (
              <tr>
                <td className="p-6 text-center text-gray-500" colSpan="7">Belum ada pesanan.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {bookings.links?.length > 1 && (
        <div className="mt-6 flex gap-2">
          {bookings.links.map((l, i) => (
            <Link
              key={i}
              href={l.url || '#'}
              className={`px-3 py-1 rounded border ${l.active ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white'}`}
              dangerouslySetInnerHTML={{ __html: l.label }}
            />
          ))}
        </div>
      )}
    </AppShell>
  )
}
