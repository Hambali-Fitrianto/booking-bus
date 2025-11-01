import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Show({ schedule, manifest }) {
  const { post, processing } = useForm({})

  const downloadCsv = (e) => {
    e.preventDefault()
    // submit POST untuk memicu stream download CSV
    post(route('admin.manifest.print', schedule.id))
  }

  return (
    <AppShell>
      <Head title="Surat Jalan / Manifest" />
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold">Surat Jalan / Manifest</h1>
          <div className="text-sm text-gray-600">
            {schedule.route_from} → {schedule.route_to} • {schedule.depart_date} • {schedule.depart_time}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={route('admin.schedules.index')} className="px-3 py-2 rounded bg-gray-100">
            ‹ Kembali
          </Link>
          <form onSubmit={downloadCsv}>
            <button
              disabled={processing}
              className="px-3 py-2 rounded bg-emerald-700 text-white"
              type="submit"
            >
              {processing ? 'Menyiapkan…' : 'Unduh CSV'}
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Seat</th>
              <th className="p-3 text-left">Penumpang</th>
              <th className="p-3 text-left">HP</th>
              <th className="p-3 text-left">Booking</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {manifest.length ? manifest.map((m, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{m.seat_number}</td>
                <td className="p-3">{m.passenger_name}</td>
                <td className="p-3">{m.passenger_phone || '-'}</td>
                <td className="p-3">{m.booking_id.slice(0,8)}…</td>
                <td className="p-3">{m.customer || '-'}</td>
                <td className="p-3">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{m.status}</span>
                </td>
                <td className="p-3 text-right">Rp {Number(m.total_amount || 0).toLocaleString()}</td>
              </tr>
            )) : (
              <tr>
                <td className="p-6 text-center text-gray-500" colSpan="7">Belum ada penumpang.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
