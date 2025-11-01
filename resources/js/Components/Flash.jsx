// resources/js/Components/Flash.jsx
import React, { useEffect, useState } from 'react'
import { usePage } from '@inertiajs/react'

export default function Flash() {
  const { flash, errors } = usePage().props
  const [msg, setMsg] = useState(null)
  const [type, setType] = useState('success')

  useEffect(() => {
    if (flash?.success) { setMsg(flash.success); setType('success') }
    else if (flash?.error) { setMsg(flash.error); setType('error') }
    else if (Object.keys(errors || {}).length) {
      setMsg('Terjadi kesalahan. Periksa input Anda.')
      setType('error')
    } else {
      setMsg(null)
    }
    if (flash?.success || flash?.error || Object.keys(errors || {}).length) {
      const t = setTimeout(()=>setMsg(null), 3000)
      return ()=>clearTimeout(t)
    }
  }, [flash, errors])

  if (!msg) return null

  const cls = type === 'success'
    ? 'bg-emerald-600'
    : 'bg-red-600'

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`text-white shadow-lg rounded-xl px-4 py-3 ${cls}`}>
        {msg}
      </div>
    </div>
  )
}
