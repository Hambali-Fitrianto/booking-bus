import React from 'react'
import { Head, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Form({ driver }) {
  const isEdit = !!driver
  const { data, setData, post, put, processing, errors } = useForm({
    name: driver?.name ?? '',
    phone: driver?.phone ?? '',
    license_no: driver?.license_no ?? '',
  })
  const submit = (e) => {
    e.preventDefault()
    isEdit ? put(route('admin.drivers.update', driver.id)) : post(route('admin.drivers.store'))
  }
  return (
    <AppShell>
      <Head title={isEdit?'Edit Driver':'Tambah Driver'} />
      <div className="max-w-xl">
        <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow space-y-3">
          {['name','phone','license_no'].map(k=>(
            <div key={k}>
              <label className="block text-sm mb-1 capitalize">{k.replace('_',' ')}</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={data[k]}
                onChange={e=>setData(k, e.target.value)}
              />
              {errors[k] && <div className="text-red-600 text-xs mt-1">{errors[k]}</div>}
            </div>
          ))}
          <button disabled={processing} className="px-4 py-2 rounded bg-emerald-700 text-white">
            {isEdit ? 'Update' : 'Simpan'}
          </button>
        </form>
      </div>
    </AppShell>
  )
}
