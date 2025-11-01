import React, { useRef } from 'react'
import { Head, Link } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Invoice({ booking }) {
  const printable = useRef(null)

  const doPrint = () => {
    const w = window.open('', 'PRINT', 'height=650,width=900,top=100,left=150')
    w.document.write('<html><head><title>Invoice</title>')
    w.document.write('<style>body{font-family:ui-sans-serif,system-ui; padding:20px} table{width:100%;border-collapse:collapse} td,th{border:1px solid #ddd;padding:8px}</style>')
    w.document.write('</head><body>')
    w.document.write(printable.current.innerHTML)
    w.document.write('</body></html>')
    w.document.close()
    w.focus()
    w.print()
    w.close()
  }

  return (
    <AppShell>
      <Head title="Invoice" />

      <div className="max-w-3xl">
        <div ref={printable} className="bg-white p-6 rounded-2xl shadow border border-emerald-100">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xl font-bold">INVOICE</div>
              <div className="text-sm text-gray-600">Booking #{booking.id}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Status</div>
              <div className="font-semibold">{booking.status}</div>
            </div>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="text-sm">
              <div className="font-semibold">Rute</div>
              <div>{booking.schedule.route_from} → {booking.schedule.route_to}</div>
            </div>
            <div className="text-sm">
              <div className="font-semibold">Jadwal</div>
              <div>{booking.schedule.depart_date} • {booking.schedule.depart_time}</div>
            </div>
          </div>

          <div className="mt-4">
            <table>
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left">Seat</th>
                  <th className="text-left">Nama</th>
                </tr>
              </thead>
              <tbody>
                {booking.items.map((it, i) => (
                  <tr key={i}>
                    <td>Seat {it.seat_number}</td>
                    <td>{it.passenger_name}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th className="text-right">Total</th>
                  <th className="text-right">Rp {Number(booking.total_amount).toLocaleString()}</th>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            Dicetak pada {new Date().toLocaleString()} • Harap tunjukkan invoice saat check-in.
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button onClick={doPrint} className="px-4 py-2 rounded bg-emerald-700 text-white">Cetak</button>
          <Link href={route('schedules.index')} className="px-4 py-2 rounded bg-gray-100">Kembali ke Jadwal</Link>
        </div>
      </div>
    </AppShell>
  )
}
