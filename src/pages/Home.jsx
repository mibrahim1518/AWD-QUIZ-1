import { Link } from "react-router-dom"

export default function Home() {
  return (
    <section className="mx-auto max-w-5xl">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Book clinic appointments in minutes.
          </h1>
          <p className="text-pretty text-base leading-relaxed text-foreground/80">
            ClinicConnect helps you discover clinics, browse doctors, and schedule appointments online. No phone calls,
            no waiting on hold — just simple, fast booking.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn" to="/appointment" aria-label="Book an appointment">
              Book Appointment
            </Link>
            <Link className="btn-outline" to="/doctors" aria-label="Browse doctors">
              Browse Doctors
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-4 text-sm text-foreground/70 sm:grid-cols-3">
            <li className="card p-4">
              <span className="block font-semibold">Secure</span>
              <span>Local-only in v0</span>
            </li>
            <li className="card p-4">
              <span className="block font-semibold">Fast</span>
              <span>Book in under 60s</span>
            </li>
            <li className="card p-4">
              <span className="block font-semibold">Reliable</span>
              <span>Clear availability</span>
            </li>
          </ul>
        </div>
        <div className="card p-6">
          <div className="aspect-[16/10] w-full rounded-md bg-muted" role="img" aria-label="Illustration placeholder" />
          <div className="mt-4 space-y-2">
            <p className="text-sm text-foreground/70">How it works</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              <li>Pick a clinic</li>
              <li>Choose a doctor and time</li>
              <li>Confirm your booking</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
