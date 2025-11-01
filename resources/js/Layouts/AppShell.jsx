// resources/js/Layouts/AppShell.jsx
import React, { useEffect, useState } from 'react'
import { Link, usePage } from '@inertiajs/react'
import { route } from 'ziggy-js'            // ⬅️ named import
import LogoutButton from '@/Components/LogoutButton'
import Flash from '@/Components/Flash'

function Icon({ name, className = 'w-5 h-5' }) {
  const icons = {
    dashboard: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 3h8v8H3V3zm10 0h8v5h-8V3zM3 13h5v8H3v-8zm7 0h11v8H10v-8z"/>
      </svg>
    ),
    schedule: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M7 2v2H5a2 2 0 0 0-2 2v1h18V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm14 7H3v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9zM7 13h5v5H7v-5z"/>
      </svg>
    ),
    report: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 3h18v2H3V3zm2 5h14v13H5V8zm2 2v9h10v-9H7zm1 1h2v7H8v-7zm4 0h2v7h-2v-7z"/>
      </svg>
    ),
    checker: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M21 7l-1.5-1.5-8.5 8.5-3.5-3.5L6 12l5 5L21 7zM3 19h18v2H3z"/>
      </svg>
    ),
    profile: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5 0-9 2.5-9 5v1h18v-1c0-2.5-4-5-9-5z"/>
      </svg>
    ),
    bus: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4 16v3a1 1 0 0 0 1 1h1a2 2 0 1 0 0-4H5a1 1 0 0 0-1 1zm13 0a2 2 0 1 0 0 4h1a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-1zM6 3h12a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3zm0 3v5h12V6H6z"/>
      </svg>
    ),
    driver: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm0 2a8 8 0 0 1 7.745 6H13a1 1 0 0 0-1-1H8.255A8 8 0 0 1 12 4Zm0 16a8 8 0 0 1-7.745-6H11a1 1 0 0 0 1 1h4.745A8 8 0 0 1 12 20Zm-6.928-8A7.963 7.963 0 0 1 7.1 6.101L9.172 8.172A3 3 0 0 0 8 10Zm13.856 0H16a3 3 0 0 0-1.172-1.828l2.072-2.071A7.963 7.963 0 0 1 18.928 12Z"/>
      </svg>
    ),
  }
  return icons[name] ?? null
}

function NavLink({ href, active, icon, children }) {
  return (
    <Link
      href={href}
      className={[
        'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition',
        active ? 'bg-emerald-100 text-emerald-900 font-semibold' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      ].join(' ')}
      aria-current={active ? 'page' : undefined}
    >
      <Icon name={icon} />
      <span>{children}</span>
    </Link>
  )
}

export default function AppShell({ children }) {
  const { auth } = usePage().props
  const user = auth?.user
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4)
    fn()
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // helper: cek route aktif
  const is = (pattern) => route().current(pattern)

  return (
    <div className="min-h-screen bg-emerald-50">
      {/* Header */}
      <header className={`sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-emerald-100 ${scrolled ? 'shadow-sm' : ''}`}>
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100" onClick={()=>setOpen(!open)} aria-label="Toggle menu">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor"><path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <Link href={route('dashboard')} className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold">BB</span>
              <span className="font-semibold text-gray-900">Booking Bus</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600 mr-2">
              <span className="truncate max-w-[10rem]">{user?.name}</span>
              <span className="text-gray-400">({user?.role})</span>
            </div>
            <LogoutButton className="px-3 py-2 rounded-lg bg-gray-900 text-white hover:bg-black" />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-4 lg:px-6 flex">
        {/* Sidebar */}
        <aside className={`fixed md:static top-16 left-0 w-72 md:w-64 shrink-0 bg-white md:bg-transparent border-r md:border-0 border-emerald-100 h-[calc(100vh-4rem)] md:h-auto p-4 md:p-0 transition -translate-x-full md:translate-x-0 ${open ? 'translate-x-0' : ''}`}>
          <nav className="space-y-1 md:py-6">
            <div className="text-xs uppercase tracking-wide text-gray-400 px-3 mb-2">Menu</div>

            <NavLink href={route('dashboard')} active={is('dashboard')} icon="dashboard">
              Dashboard
            </NavLink>

            {(user?.role === 'customer' || user?.role === 'admin') && (
              <>
                <NavLink href={route('schedules.index')} active={is('schedules.*')} icon="schedule">
                  Jadwal
                </NavLink>
                <NavLink href={route('bookings.index')} active={is('bookings.index')} icon="report">
                  Pesanan
                </NavLink>
              </>
            )}

            {(user?.role === 'checker' || user?.role === 'admin') && (
              <NavLink href={route('checker.index')} active={is('checker.*')} icon="checker">
                Checker
              </NavLink>
            )}

            <NavLink href={route('profile.show')} active={is('profile.show')} icon="profile">
              Profil
            </NavLink>

            {/* === Admin only === */}
            {user?.role === 'admin' && route().has('admin.reports.bookings') && (
              <>
                <div className="text-xs uppercase tracking-wide text-gray-400 px-3 mt-5 mb-2">Admin</div>

                <NavLink href={route('admin.schedules.index')} active={is('admin.schedules.*')} icon="bus">
                  Master Jadwal
                </NavLink>

                <NavLink href={route('admin.buses.index')} active={is('admin.buses.*')} icon="bus">
                  Master Bus
                </NavLink>

                <NavLink href={route('admin.drivers.index')} active={is('admin.drivers.*')} icon="driver">
                  Master Driver
                </NavLink>

                <NavLink href={route('admin.reports.bookings')} active={is('admin.reports.*')} icon="report">
                  Laporan Pemesanan
                </NavLink>
              </>
            )}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 py-6 md:py-8 md:pl-8">
          <Flash />
          {children}
        </main>
      </div>
    </div>
  )
}
