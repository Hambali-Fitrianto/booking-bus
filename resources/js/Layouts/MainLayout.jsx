// resources/js/Layouts/MainLayout.jsx
import React from 'react'
import { Link, usePage } from '@inertiajs/react'
import LogoutButton from '../Components/LogoutButton'

export default function MainLayout({ title = 'App', children }) {
  const { auth } = usePage().props
  const user = auth?.user

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={route('dashboard')} className="font-semibold text-lg">Booking Bus</Link>
            <nav className="hidden sm:flex items-center gap-3 text-sm text-gray-700">
              <Link href={route('dashboard')} className="hover:text-emerald-700">Dashboard</Link>
              {(user?.role === 'customer' || user?.role === 'admin') && (
                <Link href={route('schedules.index')} className="hover:text-emerald-700">Jadwal</Link>
              )}
              {(user?.role === 'admin') && (
                <>
                  <Link href={route('schedules.index')} className="hover:text-emerald-700">Master Jadwal</Link>
                  <Link href={route('reports.bookings')} className="hover:text-emerald-700">Laporan</Link>
                </>
              )}
              {(user?.role === 'checker' || user?.role === 'admin') && (
                <Link href={route('checker.index')} className="hover:text-emerald-700">Checker</Link>
              )}
              <Link href={route('profile.show')} className="hover:text-emerald-700">Profil</Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {user && <span className="text-sm text-gray-600">{user.name} <span className="text-gray-400">({user.role})</span></span>}
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  )
}
