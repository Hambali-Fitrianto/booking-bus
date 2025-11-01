// resources/js/Pages/Admin/Dashboard.jsx
import React from 'react'
import { Head, Link } from '@inertiajs/react'
import AppShell from '@/Layouts/AppShell'

function Card({ title, children, to }) {
  return (
    <Link href={to} className="block rounded-2xl bg-white shadow border border-emerald-100 p-4 hover:shadow-md transition">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-lg font-semibold mt-1">{children}</div>
    </Link>
  )
}

export default function AdminDashboard({ stats = {} }) {
  return (
    <AppShell>
      <Head title="Admin Dashboard" />
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Ringkasan dan pintasan menu admin.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Master Jadwal" to={route('admin.schedules.index')}>Kelola Jadwal</Card>
        <Card title="Master Bus" to={route('admin.buses.index')}>Kelola Bus</Card>
        <Card title="Master Driver" to={route('admin.drivers.index')}>Kelola Driver</Card>
        <Card title="Laporan Pemesanan" to={route('admin.reports.bookings')}>Lihat Laporan</Card>
      </div>
    </AppShell>
  )
}
