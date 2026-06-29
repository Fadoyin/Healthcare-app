import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { FacilityDetailPage, FacilitySettingsPage } from './pages/admin/FacilityPages'
import { StaffDirectoryPage, StaffingAnalyticsPage } from './pages/admin/StaffPages'
import { ClinicianDashboard } from './pages/clinician/ClinicianDashboard'
import { ShiftBookingPage } from './pages/clinician/ShiftBookingPage'
import { MedicationAdministrationPage } from './pages/clinician/MedicationPage'
import {
  ActivityLogPage,
  HolidayManagementPage,
  UserProfilePage,
} from './pages/clinician/ClinicianOtherPages'
import {
  PatientAppointmentsPage,
  PatientPortalPage,
  PatientProvidersPage,
  TelehealthPage,
} from './pages/patient/PatientPages'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/shifts"
              element={
                <ProtectedRoute roles={['admin', 'clinician']}>
                  <ShiftBookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/medication"
              element={
                <ProtectedRoute roles={['admin', 'clinician']}>
                  <MedicationAdministrationPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/activity"
              element={
                <ProtectedRoute roles={['admin', 'clinician']}>
                  <ActivityLogPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/staff"
              element={
                <ProtectedRoute roles={['admin']}>
                  <StaffDirectoryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <ProtectedRoute roles={['admin']}>
                  <StaffingAnalyticsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/facility/:id"
              element={
                <ProtectedRoute roles={['admin']}>
                  <FacilityDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/facility/:id/settings"
              element={
                <ProtectedRoute roles={['admin']}>
                  <FacilitySettingsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/clinician"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <ClinicianDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clinician/shifts"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <ShiftBookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clinician/patients"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <MedicationAdministrationPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clinician/logs"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <ActivityLogPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clinician/holidays"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <HolidayManagementPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clinician/profile"
              element={
                <ProtectedRoute roles={['clinician', 'admin']}>
                  <UserProfilePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/patient"
              element={
                <ProtectedRoute roles={['patient']}>
                  <PatientPortalPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/appointments"
              element={
                <ProtectedRoute roles={['patient']}>
                  <PatientAppointmentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/telehealth"
              element={
                <ProtectedRoute roles={['patient']}>
                  <TelehealthPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/providers"
              element={
                <ProtectedRoute roles={['patient']}>
                  <PatientProvidersPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
