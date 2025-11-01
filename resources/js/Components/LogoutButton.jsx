// resources/js/Components/LogoutButton.jsx
import React from 'react'
import { router } from '@inertiajs/react'

export default function LogoutButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => router.post(route('logout'))}
      className={className || 'px-3 py-2 rounded bg-gray-800 text-white hover:bg-gray-900'}
    >
      Logout
    </button>
  )
}
