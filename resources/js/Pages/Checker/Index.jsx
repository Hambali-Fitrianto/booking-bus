import React, { useState } from 'react'
import { Head, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

function Card({ title, children, action }) {
  return (
    <div className="rounded-2xl bg-white shadow border border-emerald-100 overflow-hidden">
      <div className="px-4 py-3 flex items-center justify-between border-b bg-gray-50">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

export default function CheckerIndex({ schedulesToday = [], recentCheckins = [], last = null }) {
  const { data, setData, post, processing, errors } = useForm({
    code: '',
    seat_number: ''
  })

  const submit = (e) => {
    e.preventDefault()
    post(route('checker.checkin'))
  }

  return (
    <AppShell>
      <Head title="Checker" />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Checker</h1>
        <p className="text-sm text-gray-600 mt-1">Validasi penumpang dan update status check-in.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form Check-in */}
        <Card title="Form Check-in">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700">Kode Booking</label>
              <input
                className="mt-1 w-full border rounded px-3 py-2"
                placeholder="contoh: 7a0b1c2d-..."
                value={data.code}
                onChange={(e)=>setData('code', e.target.value)}
              />
              {errors.code && <p className="text-xs text-red-600 mt-1">{errors.code}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-700">Nomor Kursi (opsional)</label>
              <input
                className="mt-1 w-full border rounded px-3 py-2"
                type="number"
                min="1"
                placeholder="mis. 12"
                value={data.seat_number}
                onChange={(e)=>setData('seat_number', e.target.value)}
              />
              {errors.seat_number && <p className="text-xs text-red-600 mt-1">{errors.seat_number}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={!data.code || processing}
                className="px-4 py-2 rounded bg-emerald-700 text-white disabled:opacity-50"
                type="submit"
              >
                {processing ? 'Memproses…' : 'Check-in'}
              </button>
              <button
                type="button"
                className="px-3 py-2 rounded bg-gray-100"
                onClick={()=>{ setData('code',''); setData('seat_number','') }}
              >
                Reset
              </button>
            </div>
          </form>

          {/* Hasil terakhir */}
          {last && (
            <div className="mt-6 rounded-xl border p-4 bg-emerald-50 border-emerald-200">
              <div className="text-sm text-gray-600 mb-2">Hasil check-in:</div>
              <div className="text-sm">
                <div><b>Booking:</b> {last.id}</div>
                <div><b>Rute:</b> {last.route}</div>
                <div><b>Berangkat:</b> {last.depart_date} • {last.depart_time}</div>
                <div><b>Customer:</b> {last.customer || '-'}</div>
                <div><b>Kursi:</b> {last.seat ?? '-'}</div>
                <div><b>Status:</b> <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{last.status}</span></div>
                <div><b>Total:</b> Rp {Number(last.total || 0).toLocaleString()}</div>
              </div>
            </div>
          )}
        </Card>

        {/* Jadwal Hari Ini */}
        <Card title="Jadwal Berangkat Hari Ini">
          <div className="space-y-3">
            {schedulesToday.length ? schedulesToday.map(s => (
              <div key={s.id} className="border rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900">{s.route_from} → {s.route_to}</div>
                  <div className="text-xs text-gray-600">{s.depart_date} • {s.depart_time}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">Kapasitas: <b>{s.seat_capacity}</b></div>
                  <div className="text-xs text-gray-500">Harga: Rp {Number(s.price).toLocaleString()}</div>
                </div>
              </div>
            )) : (
              <div className="text-sm text-gray-500">Tidak ada jadwal hari ini.</div>
            )}
          </div>
        </Card>

        {/* Check-in Terbaru */}
        <Card title="Check-in Terbaru">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-2">Waktu</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Rute</th>
                  <th className="py-2">Status</th>
                  <th className="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {recentCheckins.length ? recentCheckins.map(b => (
                  <tr key={b.id} className="border-t">
                    <td className="py-2">{new Date(b.updated_at).toLocaleString()}</td>
                    <td className="py-2">{b.customer?.user?.name ?? '-'}</td>
                    <td className="py-2">{b.schedule?.route_from} → {b.schedule?.route_to}</td>
                    <td className="py-2">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{b.status}</span>
                    </td>
                    <td className="py-2 text-right">Rp {Number(b.total_amount||0).toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr><td className="py-4 text-center text-gray-500" colSpan="5">Belum ada check-in.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
