import { clinics } from "../data/mock"

const clinicImage = {
  c1: "/images/clinic-city.jpg",
  c2: "/images/clinic-lakeside.jpg",
  c3: "/images/clinic-northside.jpg",
}

export default function Clinics() {
  return (
    <section className="mx-auto max-w-5xl">
      <h2 className="mb-6 text-2xl font-semibold">Clinics</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {clinics.map((c) => (
          <article key={c.id} className="card overflow-hidden">
            <img
              src={clinicImage[c.id] || "/placeholder.svg"}
              alt={`${c.name} exterior`}
              className="h-40 w-full object-cover"
              width={640}
              height={320}
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold">{c.name}</h3>
              <dl className="mt-2 text-sm text-foreground/80 space-y-1">
                <div className="grid grid-cols-[96px_1fr]">
                  <dt className="text-foreground/60">Location</dt>
                  <dd>{c.location}</dd>
                </div>
                <div className="grid grid-cols-[96px_1fr]">
                  <dt className="text-foreground/60">Hours</dt>
                  <dd>{c.hours}</dd>
                </div>
                <div className="grid grid-cols-[96px_1fr]">
                  <dt className="text-foreground/60">Phone</dt>
                  <dd>{c.phone}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
