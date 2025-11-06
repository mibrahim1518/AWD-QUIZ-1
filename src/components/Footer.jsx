export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-px py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src="/images/logo-mark.jpg" alt="ClinicConnect logo" className="h-6 w-6" width={24} height={24} />
              <span className="text-lg font-semibold">ClinicConnect</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Simple, reliable appointment scheduling for patients and clinics.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold tracking-wide">Quick Links</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a className="hover:text-foreground transition-colors" href="/">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="/clinics">
                  Clinics
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="/doctors">
                  Doctors
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="/appointment">
                  Book
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="/history">
                  History
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="text-sm font-semibold tracking-wide">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a className="hover:text-foreground transition-colors" href="/about">
                  About
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="/contact">
                  Contact
                </a>
              </li>
              <li>
                <a className="cursor-not-allowed opacity-60">Careers (coming soon)</a>
              </li>
            </ul>
          </nav>

          <div aria-label="Contact">
            <h2 className="text-sm font-semibold tracking-wide">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="text-foreground font-medium">Email:</span> support@clinicconnect.example
              </li>
              <li>
                <span className="text-foreground font-medium">Phone:</span> +1 (555) 123-4567
              </li>
              <li>
                <span className="text-foreground font-medium">Address:</span> 100 Health Ave, Wellness City
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          {"© "}
          {new Date().getFullYear()} ClinicConnect. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
