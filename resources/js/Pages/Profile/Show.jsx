// resources/js/Pages/Profile/Show.jsx
import React from 'react'
import { Head, useForm } from '@inertiajs/react'

export default function Show({ profile }){
  const { data, setData, post } = useForm({
    full_name: profile?.full_name||'',
    phone: profile?.phone||'',
    id_number: profile?.id_number||'',
    address: profile?.address||'',
  })
  return (
    <div className="max-w-xl mx-auto p-6">
      <Head title="Profil" />
      <div className="bg-white p-4 rounded-2xl shadow">
        {['full_name','phone','id_number','address'].map(k=>(
          <div key={k} className="mb-3">
            <label className="block text-sm capitalize">{k.replace('_',' ')}</label>
            <input className="w-full border rounded px-3 py-2" value={data[k]} onChange={e=>setData(k, e.target.value)} />
          </div>
        ))}
        <button onClick={()=>post(route('profile.update'))} className="px-4 py-2 rounded bg-emerald-700 text-white">Simpan</button>
      </div>
    </div>
  )
}
