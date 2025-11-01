// resources/js/Pages/Schedules/Index.jsx
import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'

export default function Index({ filters, schedules }){
  const { data, setData, get } = useForm({ from: filters?.from || '', to: filters?.to || '' })
  return (
    <div className="max-w-5xl mx-auto p-6">
      <Head title="Jadwal" />
      <div className="flex items-end gap-2 mb-4">
        <div className="flex-1">
          <label className="block text-sm">Dari</label>
          <input className="w-full border rounded px-3 py-2" value={data.from} onChange={e=>setData('from',e.target.value)} />
        </div>
        <div className="flex-1">
          <label className="block text-sm">Ke</label>
          <input className="w-full border rounded px-3 py-2" value={data.to} onChange={e=>setData('to',e.target.value)} />
        </div>
        <button onClick={()=>get(route('schedules.index'))} className="px-4 py-2 rounded bg-emerald-600 text-white">Cari</button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Rute</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3">Jam</th>
              <th className="p-3">Harga</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {schedules.data.map(s=>(
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.route_from} → {s.route_to}</td>
                <td className="p-3 text-center">{s.depart_date}</td>
                <td className="p-3 text-center">{s.depart_time}</td>
                <td className="p-3 text-center">Rp {Number(s.price).toLocaleString()}</td>
                <td className="p-3 text-center">
                  <Link href={route('bookings.create', s.id)} className="px-3 py-1 rounded bg-emerald-600 text-white">Pesan</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
