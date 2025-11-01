import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Index({ buses, filters }) {
  const { data, setData, get } = useForm({ q: filters?.q || '' })
  const search = (e) => { e.preventDefault(); get(route('admin.buses.index'), { preserveState: true, replace: true }) }

  return (
    <AppShell>
      <Head title="Master Bus" />
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-bold">Master Bus</h1>
        <Link href={route('admin.buses.create')} className="px-4 py-2 rounded bg-emerald-700 text-white">Tambah</Link>
      </div>

      <form onSubmit={search} className="mb-3">
        <input value={data.q} onChange={(e)=>setData('q',e.target.value)} placeholder="Cari kode / nopol"
               className="w-full md:w-72 border rounded px-3 py-2" />
      </form>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Kode</th>
              <th className="p-3 text-left">Nopol</th>
              <th className="p-3 text-center">Kapasitas</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {buses.data.map(b=>(
              <tr key={b.id} className="border-t">
                <td className="p-3">{b.code}</td>
                <td className="p-3">{b.plate_number}</td>
                <td className="p-3 text-center">{b.seat_count}</td>
                <td className="p-3 text-center">
                  <Link href={route('admin.buses.edit', b.id)} className="px-3 py-1 rounded bg-gray-800 text-white mr-2">Edit</Link>
                  <Link as="button" method="delete" href={route('admin.buses.destroy', b.id)} className="px-3 py-1 rounded bg-red-600 text-white">Hapus</Link>
                </td>
              </tr>
            ))}
            {!buses.data.length && <tr><td className="p-6 text-center text-gray-500" colSpan="4">Belum ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
