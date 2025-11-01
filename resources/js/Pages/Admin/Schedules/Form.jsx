import React from 'react'
import { Head, useForm } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Form({ schedule }){
  const isEdit = !!schedule
  const { data, setData, post, put, processing } = useForm({
    route_from: schedule?.route_from ?? '',
    route_to: schedule?.route_to ?? '',
    depart_date: schedule?.depart_date ?? '',
    depart_time: schedule?.depart_time ?? '',
    seat_capacity: schedule?.seat_capacity ?? 40,
    price: schedule?.price ?? 0,
    is_locked: schedule?.is_locked ?? false,
  })

  const submit = () => {
    isEdit
      ? put(route('admin.schedules.update', schedule.id))
      : post(route('admin.schedules.store'))
  }

  return (
    <AppShell>
      <Head title={isEdit ? 'Edit Jadwal' : 'Tambah Jadwal'} />
      <div className="max-w-xl">
        <div className="bg-white p-4 rounded-2xl shadow">
          {['route_from','route_to','depart_date','depart_time','seat_capacity','price'].map(k=>(
            <div key={k} className="mb-3">
              <label className="block text-sm mb-1 capitalize">{k.replace('_',' ')}</label>
              <input
                className="w-full border rounded px-3 py-2"
                type={['seat_capacity','price'].includes(k)?'number':(k.includes('date')?'date':(k.includes('time')?'time':'text'))}
                value={data[k]}
                onChange={e=>setData(k, e.target.value)}
              />
            </div>
          ))}
          {isEdit && (
            <label className="inline-flex items-center gap-2 mb-3">
              <input type="checkbox" checked={data.is_locked} onChange={e=>setData('is_locked', e.target.checked)} />
              Kunci jadwal
            </label>
          )}
          <button onClick={submit} disabled={processing} className="px-4 py-2 rounded bg-emerald-700 text-white">
            {isEdit ? 'Update' : 'Simpan'}
          </button>
        </div>
      </div>
    </AppShell>
  )
}
