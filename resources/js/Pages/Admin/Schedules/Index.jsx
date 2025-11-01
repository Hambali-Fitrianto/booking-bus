import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

function Card({ children }) {
  return <div className="rounded-2xl bg-white shadow border border-emerald-100 p-4">{children}</div>
}

export default function SchedulesIndex({ schedules, filters }) {
  const { data, setData, get } = useForm({
    from: filters?.from || '',
    to: filters?.to || '',
  })

  const search = (e) => {
    e.preventDefault()
    get(route('schedules.index'), { preserveState: true, replace: true })
  }

  return (
    <AppShell>
      <Head title="Jadwal" />

      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Jadwal & Pemesanan</h1>
        <p className="text-sm text-gray-600 mt-1">Cari rute, pilih kursi, dan lanjutkan ke konfirmasi.</p>
      </div>

      <form onSubmit={search} className="grid sm:grid-cols-4 gap-3 mb-4">
        <input
          className="border rounded px-3 py-2"
          placeholder="Dari (mis. Surabaya)"
          value={data.from}
          onChange={(e)=>setData('from', e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Ke (mis. Sidoarjo)"
          value={data.to}
          onChange={(e)=>setData('to', e.target.value)}
        />
        <div className="sm:col-span-2 flex gap-2">
          <button className="px-4 py-2 rounded bg-emerald-700 text-white">Terapkan</button>
          <button type="button"
            onClick={()=>{ setData('from',''); setData('to',''); get(route('schedules.index'), { preserveState: true, replace: true }) }}
            className="px-4 py-2 rounded bg-gray-100"
          >
            Reset
          </button>
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {schedules.data.map(s => (
          <Card key={s.id}>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-semibold text-gray-900">{s.route_from} → {s.route_to}</div>
                <div className="text-sm text-gray-600">{s.depart_date} • {s.depart_time}</div>
                <div className="mt-2 text-xs text-gray-500">Kapasitas: {s.seat_capacity}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Mulai</div>
                <div className="text-xl font-bold">Rp {Number(s.price).toLocaleString()}</div>
              </div>
            </div>
            <div className="mt-4 text-right">
              <Link
                href={route('bookings.create', s.id)}
                className="px-3 py-2 rounded bg-emerald-700 text-white hover:bg-emerald-800"
              >
                Pilih Kursi
              </Link>
            </div>
          </Card>
        ))}
        {!schedules.data.length && (
          <div className="text-gray-500">Tidak ada jadwal dengan filter saat ini.</div>
        )}
      </div>

      {/* pagination */}
      {schedules.links?.length > 1 && (
        <div className="mt-6 flex gap-2">
          {schedules.links.map((l, i) => (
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
