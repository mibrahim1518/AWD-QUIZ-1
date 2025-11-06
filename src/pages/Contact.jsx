"use client"

import { useState } from "react"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Front-end only in v0
    setSent(true)
    // Optionally log for debugging then remove:
    // console.log("[v0] Contact form submitted:", form)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden">
        <img
          src="/images/contact-support.jpg"
          alt="Contact support illustration with headset"
          className="h-64 w-full object-cover md:h-80"
        />
        <div className="container mx-auto px-4 py-8 md:py-10">
          <h1 className="text-3xl font-semibold text-balance">Contact Us</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">
            Questions, feedback, or partnership inquiries? We’d love to hear from you.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold">Get in touch</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">Email:</span> support@clinicconnect.example
              </li>
              <li>
                <span className="font-medium text-foreground">Phone:</span> +1 (555) 123-4567
              </li>
              <li>
                <span className="font-medium text-foreground">Address:</span> 100 Health Ave, Suite 200, Wellness City
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="card p-6">
            <h2 className="text-xl font-semibold">Send a message</h2>
            {sent ? (
              <p className="mt-3 rounded-md bg-success/10 p-3 text-success">
                Thanks! Your message has been recorded locally for v0.
              </p>
            ) : (
              <div className="mt-4 grid gap-4">
                <label className="grid gap-1">
                  <span className="text-sm">Name</span>
                  <input
                    className="input"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    required
                  />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm">Email</span>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    required
                  />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm">Message</span>
                  <textarea
                    className="input min-h-[120px]"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                  />
                </label>
                <button type="submit" className="btn">
                  Send
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}
