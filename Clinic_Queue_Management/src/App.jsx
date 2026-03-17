import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import AdminHome from './pages/admin/AdminHome.jsx'
import PatientHome from './pages/patient/PatientHome.jsx'
import DoctorHome from './pages/doctor/DoctorHome.jsx'

export function TopBar({ title }) {
  const { user, logout } = useAuth()

  return (
    <div className="card row" style={{ marginBottom: 12 }}>
      <div>
        <div style={{ fontSize: 18, fontWeight: 650 }}>{title}</div>
        {user ? (
          <div className="muted" style={{ fontSize: 13 }}>
            {user.name} · {user.role} · {user.clinicName} ({user.clinicCode})
          </div>
        ) : null}
      </div>
      <div className="spacer" />
      <button className="btn danger" onClick={logout}>
        Logout
      </button>
    </div>
  )
}

function PageShell({ title, children }) {
  return (
    <div className="container">
      <TopBar title={title} />
      {children}
    </div>
  )
}

function AuthedRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  const byRole = {
    admin: '/admin',
    patient: '/patient',
    doctor: '/doctor',
  }

  return <Navigate to={byRole[user.role] || '/login'} replace />
}

function Protected({ children }) {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" replace />
}

function RoleOnly({ allow, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return allow.includes(user.role) ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/"
          element={
            <Protected>
              <AuthedRedirect />
            </Protected>
          }
        />

        <Route
          path="/admin"
          element={
            <Protected>
              <RoleOnly allow={['admin']}>
                <PageShell title="Admin">
                  <AdminHome />
                </PageShell>
              </RoleOnly>
            </Protected>
          }
        />
        <Route
          path="/patient"
          element={
            <Protected>
              <RoleOnly allow={['patient']}>
                <PageShell title="Patient">
                  <PatientHome />
                </PageShell>
              </RoleOnly>
            </Protected>
          }
        />
        <Route
          path="/doctor"
          element={
            <Protected>
              <RoleOnly allow={['doctor']}>
                <PageShell title="Doctor">
                  <DoctorHome />
                </PageShell>
              </RoleOnly>
            </Protected>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

