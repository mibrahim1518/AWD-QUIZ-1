export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden">
        <img
          src="/images/about-team.jpg"
          alt="Our clinic team smiling in the lobby"
          className="h-64 w-full object-cover md:h-80"
        />
        <div className="container mx-auto px-4 py-8 md:py-10">
          <h1 className="text-3xl font-semibold text-balance">About ClinicConnect</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">
            ClinicConnect makes scheduling healthcare simple. We bring clinics and patients together with clear
            availability, quick booking, and helpful reminders — all in one place.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <h2 className="text-xl font-semibold">Our Mission</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Reduce friction in accessing healthcare by providing a delightful, transparent, and reliable booking
              experience.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-semibold">For Patients</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Discover clinics, compare doctors, and book appointments that fit your schedule — with clarity and
              confidence.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-semibold">For Clinics</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Showcase services and availability, and streamline your scheduling to reduce no-shows and manual
              coordination.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
