import React, { useRef } from 'react'
import { Head, useForm, Link } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Confirm({ booking }) {
  const fileRef = useRef(null)
  const { post, processing, setData, errors } = useForm({ proof: null })

  const submit = (e) => {
    e.preventDefault()
    post(route('bookings.upload-proof', booking.id), {
      forceFormData: true,
      onSuccess: () => { if (fileRef.current) fileRef.current.value = '' }
    })
  }

  return (
    <AppShell>
      <Head title="Konfirmasi Pembayaran" />

      <div className="max-w-3xl space-y-4">
        <div className="bg-white p-4 rounded-2xl shadow border border-emerald-100">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-lg font-semibold">Booking #{booking.id.slice(0,8)}…</div>
              <div className="text-sm text-gray-600">
                {booking.schedule.route_from} → {booking.schedule.route_to} • {booking.schedule.depart_date} • {booking.schedule.depart_time}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500">Total</div>
              <div className="text-xl font-bold">Rp {Number(booking.total_amount).toLocaleString()}</div>
              <div className="mt-1">
                <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100">{booking.status}</span>
              </div>
            </div>
          </div>

          <div className="mt-3">
            <div className="text-sm font-medium mb-1">Penumpang</div>
            <div className="text-sm rounded border">
              {booking.items.map((it, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-2 border-b last:border-b-0">
                  <div>Seat {it.seat_number}</div>
                  <div className="text-gray-700">{it.passenger_name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow border border-emerald-100">
          <form onSubmit={submit} className="space-y-3">
            <div className="text-sm text-gray-700">Upload bukti transfer (JPG/PNG, maks 2MB)</div>
            <input
              type="file"
              ref={fileRef}
              accept="image/*"
              className="block w-full text-sm"
              onChange={(e)=>setData('proof', e.target.files?.[0] ?? null)}
            />
            {errors.proof && <div className="text-xs text-red-600">{errors.proof}</div>}
            <div className="flex items-center gap-2">
              <button disabled={processing} className="px-4 py-2 rounded bg-emerald-700 text-white">
                {processing ? 'Mengunggah…' : 'Upload Bukti'}
              </button>
              <Link href={route('bookings.invoice', booking.id)} className="px-4 py-2 rounded bg-gray-800 text-white">
                Lihat Invoice
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  )
}
