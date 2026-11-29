export type VisitDateAgainstPatientResponse = {
  status: number
  body: Array<{
    booking_id: number
    appointment_date: string
    booking_number: string
    patient_id: number
    doctor_id: number
    isFinal: boolean
  }>
}
