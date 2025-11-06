"use client"

import { useMemo, useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { clinics, doctors } from "../data/mock"
import { useAppointments } from "../context/AppointmentContext"
import { useAuth } from "../context/AuthContext"

const clinicsById = Object.fromEntries(clinics.map((c) => [c.id, c]))
const doctorsById = Object.fromEntries(doctors.map((d) => [d.id, d]))

export default function Appointment() {
  const { search } = useLocation()
  const params = useMemo(() => new URLSearchParams(search), [search])
  const navigate = useNavigate()
  const { addAppointment } = useAppointments()
  const { user } = useAuth()

  const initialDoctorId = params.get("doctorId") || ""
  const initialSlot = params.get("slot") || ""

  const [clinicId, setClinicId] = useState(initialDoctorId ? (doctorsById[initialDoctorId]?.clinicId ?? "") : "")
  const [doctorId, setDoctorId] = useState(initialDoctorId)
  const [date, setDate] = useState(initialSlot ? initialSlot.slice(0, 10) : "")
  const [time, setTime] = useState(initialSlot ? initialSlot.slice(11, 16) : "")
  const [name, setName] = useState("")
  const [reason, setReason] = useState("Consultation")

  // Pre-fill name if user is logged in
  useEffect(() => {
    if (user?.name && !name) {
      setName(user.name)
    }
  }, [user, name])

  const filteredDoctors = useMemo(
    () => (clinicId ? doctors.filter((d) => d.clinicId === clinicId) : doctors),
    [clinicId],
  )

  const onSubmit = (e) => {
    e.preventDefault()
    if (!clinicId || !doctorId || !date || !time || !name) return
    const slotISO = new Date(`${date}T${time}`).toISOString()
    addAppointment({
      clinicId,
      doctorId,
      patientName: name,
      reason,
      slot: slotISO,
    })
    navigate("/history")
  }

  return (
    <section className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-2xl font-semibold">Book Appointment</h2>
      <form onSubmit={onSubmit} className="card p-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="clinic" className="text-sm">
              Clinic
            </label>
            <select
              id="clinic"
              className="w-full rounded-md border border-border bg-background px-3 py-2"
              value={clinicId}
              onChange={(e) => {
                setClinicId(e.target.value)
                // Reset doctor if clinic changes
                setDoctorId("")
              }}
              required
            >
              <option value="" disabled>
                Select a clinic
              </option>
              {clinics.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="doctor" className="text-sm">
              Doctor
            </label>
            <select
              id="doctor"
              className="w-full rounded-md border border-border bg-background px-3 py-2"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              <option value="" disabled>
                Select a doctor
              </option>
              {filteredDoctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.specialization}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="date" className="text-sm">
              Date
            </label>
            <input
              id="date"
              type="date"
              className="w-full rounded-md border border-border bg-background px-3 py-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="time" className="text-sm">
              Time
            </label>
            <input
              id="time"
              type="time"
              className="w-full rounded-md border border-border bg-background px-3 py-2"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="name" className="text-sm">
            Patient name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            className="w-full rounded-md border border-border bg-background px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="reason" className="text-sm">
            Reason
          </label>
          <select
            id="reason"
            className="w-full rounded-md border border-border bg-background px-3 py-2"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            <option>Consultation</option>
            <option>Follow-up</option>
            <option>Routine Check</option>
            <option>Prescription</option>
          </select>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" className="btn">
            Confirm Booking
          </button>
          <span className="text-sm text-foreground/70">You can review it from History anytime.</span>
        </div>
      </form>
    </section>
  )
}
