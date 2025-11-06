import { clinics, doctors } from "../data/mock"
import { useAppointments } from "../context/AppointmentContext"

const clinicById = Object.fromEntries(clinics.map((c) => [c.id, c]))
const doctorById = Object.fromEntries(doctors.map((d) => [d.id, d]))

const doctorImage = {
  d1: "/images/doctor-amelia.jpg",
  d2: "/images/doctor-rahul.jpg",
  d3: "/images/doctor-sofia.jpg",
}

export default function History() {
  const { appointments } = useAppointments()

  return (
    <section className="mx-auto max-w-4xl">
      <h2 className="mb-6 text-2xl font-semibold">Appointment History</h2>
      {appointments.length === 0 ? (
        <p className="text-foreground/70">No appointments yet. Book one from the Book page.</p>
      ) : (
        <ul className="grid gap-4">
          {appointments
            .slice()
            .reverse()
            .map((a) => {
              const clinic = clinicById[a.clinicId]
              const doctor = doctorById[a.doctorId]
              const dt = new Date(a.slot)
              return (
                <li key={a.id} className="card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={doctorImage[a.doctorId] || "/placeholder.svg"}
                        alt={`${doctor?.name} — ${doctor?.specialization}`}
                        className="h-10 w-10 rounded-full object-cover"
                        width={40}
                        height={40}
                      />
                      <div>
                        <p className="font-semibold">
                          {doctor?.name} • {doctor?.specialization}
                        </p>
                        <p className="text-sm text-foreground/70">
                          {clinic?.name} — {clinic?.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {dt.toLocaleDateString()} {dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                      <p className="text-sm text-foreground/70">{a.reason}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-foreground/60">
                    Booked by {a.patientName} · Ref {a.id.slice(0, 8)}
                  </p>
                </li>
              )
            })}
        </ul>
      )}
    </section>
  )
}
