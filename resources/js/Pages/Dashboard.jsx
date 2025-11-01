import React from 'react'
import { Head, Link, usePage } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

export default function Dashboard() {
  const { auth } = usePage().props
  const user = auth?.user

  return (
    <AppShell>
      <Head title="Dashboard" />

      <div className="max-w-4xl">
        <div className="bg-white rounded-2xl shadow p-6 border border-emerald-100">
          <h1 className="text-2xl font-bold text-gray-900">Halo, {user?.name?.split(' ')[0] ?? 'Pengguna'}! 👋</h1>
          <p className="text-gray-600 mt-2">
            Selamat datang! Gunakan menu di atas. Untuk memesan tiket, buka halaman <b>Jadwal</b> lalu pilih kursi.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <Link
              href={route('schedules.index')}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800"
            >
              Lihat Jadwal
            </Link>
            <Link
              href={route('profile.show')}
              className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200"
            >
              Ubah Profil
            </Link>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
          <div className="font-semibold text-emerald-900">Tip</div>
          <div className="text-sm text-emerald-800 mt-1">
            Setelah bayar, upload bukti pada halaman <i>Konfirmasi</i> agar Admin bisa memverifikasi lebih cepat.
          </div>
        </div>
      </div>
    </AppShell>
  )
}
