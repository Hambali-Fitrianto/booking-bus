import React from 'react'
import { Head, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Form({ bus }) {
  const isEdit = !!bus
  const { data, setData, post, put, processing, errors } = useForm({
    code: bus?.code ?? '',
    plate_number: bus?.plate_number ?? '',
    seat_count: bus?.seat_count ?? 40,
  })
  const submit = (e) => {
    e.preventDefault()
    isEdit ? put(route('admin.buses.update', bus.id)) : post(route('admin.buses.store'))
  }
  return (
    <AppShell>
      <Head title={isEdit?'Edit Bus':'Tambah Bus'} />
      <div className="max-w-xl">
        <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow space-y-3">
          {['code','plate_number','seat_count'].map(k=>(
            <div key={k}>
              <label className="block text-sm mb-1 capitalize">{k.replace('_',' ')}</label>
              <input
                type={k==='seat_count'?'number':'text'}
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
