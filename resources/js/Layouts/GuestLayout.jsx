// resources/js/Layouts/GuestLayout.jsx
import React from 'react'
import { Link } from '@inertiajs/react'

export default function GuestLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-emerald-300/30 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Brand / Illustration */}
          <div className="hidden md:flex flex-col justify-between rounded-2xl p-8 bg-white/60 backdrop-blur border border-emerald-100 shadow-sm">
            <div>
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
                  BB
                </span>
                <span className="text-lg font-semibold text-gray-800">Booking Bus</span>
              </Link>

              <h1 className="mt-8 text-3xl font-bold leading-snug text-gray-900">
                Selamat Datang Kembali 👋
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Masuk untuk memesan tiket, kelola jadwal, atau lakukan pengecekan penumpang.
              </p>
            </div>

            <div className="mt-10">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-sm text-emerald-900">
                  Tip: Gunakan akun demo yang disediakan di seeder untuk eksplor cepat.
                </p>
                <ul className="mt-2 text-xs text-emerald-800 space-y-1">
                  <li><b>Admin</b>: admin@gmail.com / admin</li>
                  <li><b>Checker</b>: checker@gmail.com / checker</li>
                  <li><b>Customer</b>: customer@gmail.com / customer</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 text-xs text-gray-500">
              © {new Date().getFullYear()} Booking Bus. All rights reserved.
            </div>
          </div>

          {/* Right: Auth Card */}
          <div className="rounded-2xl bg-white border border-emerald-100 shadow-md">
            <div className="p-6 sm:p-8">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
