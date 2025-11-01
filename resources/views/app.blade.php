{{-- resources/views/app.blade.php --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_','-', app()->getLocale()) }}" data-turbo="false">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- CSRF untuk axios/fetch --}}
    <meta name="csrf-token" content="{{ csrf_token() }}">

    {{-- Judul berbasis Inertia --}}
    <title inertia>{{ config('app.name', 'Booking Bus') }}</title>

    {{-- Vite React refresh (dev only) --}}
    @viteReactRefresh

    {{-- Ziggy: inject window.route() + window.Ziggy --}}
    @routes

    {{-- Vite entry --}}
    @vite(['resources/js/app.jsx'])

    {{-- Tailwind CDN (pakai ini jika tidak build via PostCSS) --}}
    <script src="https://cdn.tailwindcss.com"></script>

    {{-- Head dari Inertia (meta per-halaman) --}}
    @inertiaHead
</head>
<body class="antialiased bg-gray-50 text-gray-900">
    @inertia
</body>
</html>
