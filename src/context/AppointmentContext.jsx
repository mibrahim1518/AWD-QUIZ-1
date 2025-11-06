"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

const AppointmentContext = createContext(null)

const STORAGE_KEY = "clinicconnect.appointments.v0"

export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setAppointments(JSON.parse(raw))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
    } catch {}
  }, [appointments])

  const addAppointment = (appt) => {
    setAppointments((prev) => [...prev, { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...appt }])
  }

  const value = useMemo(() => ({ appointments, addAppointment }), [appointments])

  return <AppointmentContext.Provider value={value}>{children}</AppointmentContext.Provider>
}

export function useAppointments() {
  const ctx = useContext(AppointmentContext)
  if (!ctx) throw new Error("useAppointments must be used within AppointmentProvider")
  return ctx
}
