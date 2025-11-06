import { Link } from "react-router-dom"
import { clinics, doctors } from "../data/mock"

const clinicById = Object.fromEntries(clinics.map((c) => [c.id, c]))

function SlotButton({ doctorId, slot }) {
  const dt = new Date(slot)
  const label = `${dt.toLocaleDateString()} ${dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
  const qs = new URLSearchParams({ doctorId, slot }).toString()
  return (
    <Link className="btn-outline text-sm" to={`/appointment?${qs}`} aria-label={`Book ${label}`}>
      {label}
    </Link>
  )
}

const doctorImage = {
  d1: "/images/doctor-amelia.jpg",
  d2: "/images/doctor-rahul.jpg",
  d3: "/images/doctor-sofia.jpg",
}

export default function Doctors() {
  return (
    <section className="mx-auto max-w-5xl">
      <h2 className="mb-6 text-2xl font-semibold">Doctors</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {doctors.map((d) => {
          const clinic = clinicById[d.clinicId]
          return (
            <article key={d.id} className="card p-5">
              <header className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <img
                    src={doctorImage[d.id] || "/placeholder.svg"}
                    alt={`${d.name} — ${d.specialization}`}
                    className="h-14 w-14 rounded-full object-cover"
                    width={56}
                    height={56}
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{d.name}</h3>
                    <p className="text-sm text-foreground/70">{d.specialization}</p>
                    <p className="mt-1 text-sm text-foreground/70">{clinic?.name}</p>
                  </div>
                </div>
              </header>
              <div className="mt-4 flex flex-wrap gap-2">
                {d.availableSlots.length === 0 ? (
                  <span className="text-sm text-foreground/60">No slots available</span>
                ) : (
                  d.availableSlots.map((slot) => <SlotButton key={slot} doctorId={d.id} slot={slot} />)
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
