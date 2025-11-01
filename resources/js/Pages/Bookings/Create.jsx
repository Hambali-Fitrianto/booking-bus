// resources/js/Pages/Bookings/Create.jsx
import React, { useMemo, useState } from "react";
import { Head, Link, router } from "@inertiajs/react"; // ⬅️ pakai router, bukan useForm
import { route } from "ziggy-js";
import AppShell from "@/Layouts/AppShell";

function Seat({ n, taken, selected, onToggle }) {
  const base =
    "inline-flex items-center justify-center h-10 w-12 rounded-lg border text-sm transition";
  const cls = taken
    ? "bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed"
    : selected
    ? "bg-emerald-600 text-white border-emerald-600"
    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";
  return (
    <button
      type="button"
      disabled={taken}
      className={`${base} ${cls}`}
      onClick={() => onToggle(n)}
      aria-pressed={!!selected}
      aria-disabled={taken}
    >
      {n}
    </button>
  );
}

export default function Create({ schedule, takenSeats = [] }) {
  const [selected, setSelected] = useState(new Set());
  const [submitting, setSubmitting] = useState(false);

  const price = Number(schedule?.price ?? 0);
  const capacity = Number(schedule?.seat_capacity ?? 0);

  const taken = useMemo(
    () => new Set((takenSeats || []).map((x) => Number(x))),
    [takenSeats]
  );

  const toggle = (n) => {
    const next = new Set(selected);
    next.has(n) ? next.delete(n) : next.add(n);
    setSelected(next);
  };

  const submit = (e) => {
    e.preventDefault();

    // ubah Set -> Array terurut
    const seats = Array.from(selected).sort((a, b) => a - b);

    if (seats.length === 0) return; // cegah submit kosong (yang memicu 302 validasi)

    const payload = {
      schedule_id: schedule.id,
      passengers: seats.map((s) => ({ seat_number: s })), // name/phone optional (nullable)
    };

    setSubmitting(true);
    router.post(route("bookings.store"), payload, {
      preserveScroll: true,
      onFinish: () => setSubmitting(false),
    });
  };

  const total = selected.size * price;

  return (
    <AppShell>
      <Head title="Pilih Kursi" />
      <div className="max-w-xl">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold text-gray-900">
                {schedule.route_from} → {schedule.route_to}
              </div>
              <div className="text-sm text-gray-500">
                {schedule.depart_date} • {schedule.depart_time}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Harga</div>
              <div className="text-lg font-semibold">
                Rp {price.toLocaleString("id-ID")}
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="mt-5 space-y-4">
            <div className="grid grid-cols-8 gap-2">
              {Array.from({ length: capacity }, (_, i) => i + 1).map((n) => (
                <Seat
                  key={n}
                  n={n}
                  taken={taken.has(n)}
                  selected={selected.has(n)}
                  onToggle={toggle}
                />
              ))}
            </div>

            <div className="text-sm text-gray-600">
              Total kursi dipilih:{" "}
              <span className="font-semibold">{selected.size}</span> • Estimasi:{" "}
              <span className="font-semibold">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>

            {/* error dari server (Inertia) akan muncul via Flash di layout; 
                kalau mau inline, bisa baca from page props errors */}

            <div className="flex items-center justify-between">
              <Link
                href={route("schedules.index")}
                className="rounded-lg border px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Kembali
              </Link>
              <button
                type="submit"
                disabled={submitting || selected.size === 0}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {submitting ? "Memproses..." : "Lanjut Konfirmasi"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
