import { api } from './api.js'

export async function apiLogin(body) {
  const { data } = await api.post('/auth/login', body)
  return data
}

export async function apiAdminClinic() {
  const { data } = await api.get('/admin/clinic')

  const clinicSrc = data?.clinic ?? data
  const countsSrc = data?.counts ?? data?.stats ?? {}

  return {
    clinic: {
      id: String(clinicSrc?.id ?? ''),
      name: String(clinicSrc?.name ?? clinicSrc?.clinicName ?? ''),
      code: String(clinicSrc?.code ?? clinicSrc?.clinicCode ?? ''),
    },
    counts: {
      doctors: Number(countsSrc?.doctors ?? countsSrc?.doctorCount ?? 0),
      patients: Number(countsSrc?.patients ?? countsSrc?.patientCount ?? 0),
      appointments: Number(countsSrc?.appointments ?? countsSrc?.appointmentCount ?? 0),
    },
  }
}

export async function apiAdminUsers() {
  const { data } = await api.get('/admin/users')
  return data
}

export async function apiAdminCreateUser(body) {
  const { data } = await api.post('/admin/users', body)
  return data
}

// Patient
export async function apiBookAppointment(body) {
  const { data } = await api.post('/appointments', body)
  return data
}

export async function apiMyAppointments() {
  const { data } = await api.get('/appointments/my')
  return data
}

export async function apiAppointmentDetails(id) {
  const { data } = await api.get(`/appointments/${id}`)
  return data
}

export async function apiMyPrescriptions() {
  const { data } = await api.get('/prescriptions/my')
  return data
}

export async function apiMyReports() {
  const { data } = await api.get('/reports/my')
  return data
}

// Receptionist
export async function apiQueue(date) {
  const { data } = await api.get('/queue', { params: { date } })
  return data
}

export async function apiUpdateQueueStatus(id, status) {
  const { data } = await api.patch(`/queue/${id}`, { status })
  return data
}

// Doctor
export async function apiDoctorQueue() {
  const { data } = await api.get('/doctor/queue')
  return data
}

export async function apiAddPrescription(appointmentId, body) {
  const { data } = await api.post(`/prescriptions/${appointmentId}`, body)
  return data
}

export async function apiAddReport(appointmentId, body) {
  const { data } = await api.post(`/reports/${appointmentId}`, body)
  return data
}

