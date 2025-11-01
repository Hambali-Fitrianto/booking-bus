import Checkbox from '@/Components/Checkbox'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import GuestLayout from '@/Layouts/GuestLayout'
import { Head, Link, useForm } from '@inertiajs/react'

export default function Login({ status, canResetPassword }) {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  })

  const submit = (e) => {
    e.preventDefault()
    post(route('login'), {
      onFinish: () => reset('password'),
    })
  }

  return (
    <GuestLayout>
      <Head title="Masuk" />

      {/* Header small for mobile */}
      <div className="md:hidden mb-6 flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">BB</div>
        <div>
          <div className="text-base font-semibold text-gray-900">Booking Bus</div>
          <div className="text-xs text-gray-500">Pesan tiket bus dengan mudah</div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Masuk ke akun</h2>
        <p className="mt-1 text-sm text-gray-600">Silakan isi email dan password Anda.</p>
      </div>

      {status && (
        <div className="mb-4 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded p-3">
          {status}
        </div>
      )}

      <form onSubmit={submit} className="space-y-5">
        <div>
          <InputLabel htmlFor="email" value="Email" />
          <TextInput
            id="email"
            type="email"
            name="email"
            value={data.email}
            className="mt-1 block w-full"
            placeholder="you@example.com"
            autoComplete="username"
            isFocused={true}
            onChange={(e) => setData('email', e.target.value)}
          />
          <InputError message={errors.email} className="mt-2" />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <InputLabel htmlFor="password" value="Password" />
            {canResetPassword && (
              <Link
                href={route('password.request')}
                className="text-xs text-emerald-700 hover:text-emerald-800 underline"
              >
                Lupa password?
              </Link>
            )}
          </div>

          <TextInput
            id="password"
            type="password"
            name="password"
            value={data.password}
            className="mt-1 block w-full"
            placeholder="••••••••"
            autoComplete="current-password"
            onChange={(e) => setData('password', e.target.value)}
          />
          <InputError message={errors.password} className="mt-2" />
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2">
            <Checkbox
              name="remember"
              checked={data.remember}
              onChange={(e) => setData('remember', e.target.checked)}
            />
            <span className="text-sm text-gray-600">Ingat saya</span>
          </label>

          {/* (Opsional) Link ke Register jika dibuka */}
          {route().has?.('register') && (
            <Link href={route('register')} className="text-sm text-gray-600 hover:text-gray-800 underline">
              Daftar akun
            </Link>
          )}
        </div>

        <PrimaryButton
          className="w-full justify-center bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500"
          disabled={processing}
        >
          {processing ? 'Memproses...' : 'Masuk'}
        </PrimaryButton>
      </form>

      {/* divider */}
      <div className="mt-6 flex items-center gap-3">
        <div className="h-px bg-gray-200 flex-1" />
        <span className="text-xs text-gray-400">atau</span>
        <div className="h-px bg-gray-200 flex-1" />
      </div>

      {/* Quick demo credentials (opsional tampil) */}
      <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
        <div className="text-sm font-semibold text-gray-800 mb-2">Akun Demo</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded border border-emerald-100 bg-white p-3">
            <div className="font-medium text-emerald-800">Admin</div>
            <div>admin@gmail.com</div>
            <div>admin</div>
          </div>
          <div className="rounded border border-emerald-100 bg-white p-3">
            <div className="font-medium text-emerald-800">Checker</div>
            <div>checker@gmail.com</div>
            <div>checker</div>
          </div>
          <div className="rounded border border-emerald-100 bg-white p-3">
            <div className="font-medium text-emerald-800">Customer</div>
            <div>customer@gmail.com</div>
            <div>customer</div>
          </div>
        </div>
      </div>
    </GuestLayout>
  )
}
