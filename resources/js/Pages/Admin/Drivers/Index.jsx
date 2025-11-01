import React from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Index({ drivers, filters }) {
  const { data, setData, get } = useForm({ q: filters?.q || '' })
  const search = (e) => { e.preventDefault(); get(route('admin.drivers.index'), { preserveState: true, replace: true }) }

  return (
    <AppShell>
      <Head title="Master Driver" />
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-bold">Master Driver</h1>
        <Link href={route('admin.drivers.create')} className="px-4 py-2 rounded bg-emerald-700 text-white">Tambah</Link>
      </div>

      <form onSubmit={search} className="mb-3">
        <input value={data.q} onChange={(e)=>setData('q',e.target.value)} placeholder="Cari nama/HP/SIM"
               className="w-full md:w-72 border rounded px-3 py-2" />
      </form>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-left">HP</th>
              <th className="p-3 text-left">No. SIM</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {drivers.data.map(d=>(
              <tr key={d.id} className="border-t">
                <td className="p-3">{d.name}</td>
                <td className="p-3">{d.phone || '-'}</td>
                <td className="p-3">{d.license_no}</td>
                <td className="p-3 text-center">
                  <Link href={route('admin.drivers.edit', d.id)} className="px-3 py-1 rounded bg-gray-800 text-white mr-2">Edit</Link>
                  <Link as="button" method="delete" href={route('admin.drivers.destroy', d.id)} className="px-3 py-1 rounded bg-red-600 text-white">Hapus</Link>
                </td>
              </tr>
            ))}
            {!drivers.data.length && <tr><td className="p-6 text-center text-gray-500" colSpan="4">Belum ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
