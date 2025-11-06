export const clinics = [
  {
    id: "c1",
    name: "City Health Clinic",
    location: "Downtown",
    hours: "Mon–Fri, 8:00–18:00",
    phone: "(555) 123-4567",
  },
  {
    id: "c2",
    name: "Lakeside Family Care",
    location: "Lakeside",
    hours: "Mon–Sat, 9:00–17:00",
    phone: "(555) 987-6543",
  },
  {
    id: "c3",
    name: "Northside Medical Center",
    location: "North District",
    hours: "Mon–Fri, 7:00–19:00",
    phone: "(555) 222-3344",
  },
]

export const doctors = [
  {
    id: "d1",
    name: "Dr. Amelia Clark",
    specialization: "Pediatrics",
    clinicId: "c1",
    availableSlots: ["2025-10-10T09:00", "2025-10-10T11:00", "2025-10-11T14:00"],
  },
  {
    id: "d2",
    name: "Dr. Rahul Mehta",
    specialization: "Cardiology",
    clinicId: "c2",
    availableSlots: ["2025-10-10T10:30", "2025-10-12T13:30"],
  },
  {
    id: "d3",
    name: "Dr. Sofia Martinez",
    specialization: "Dermatology",
    clinicId: "c3",
    availableSlots: ["2025-10-11T09:15", "2025-10-11T16:00", "2025-10-12T15:30"],
  },
]
