import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

// Admin Pages
import DoctorsPage from "./pages/admin/DoctorsPage";
import DepartmentsPage from "./pages/admin/DepartmentsPage";
import AppointmentsPage from "./pages/admin/AppointmentsPage";
import BillingPage from "./pages/admin/BillingPage";

// Doctor Pages
import MyAppointmentsPage from "./pages/doctor/MyAppointmentsPage";
import PatientsPage from "./pages/doctor/PatientsPage";

// Receptionist Pages
import RegisterPatientPage from "./pages/receptionist/RegisterPatientPage";
import BookAppointmentPage from "./pages/receptionist/BookAppointmentPage";
import GenerateBillPage from "./pages/receptionist/GenerateBillPage";

// Patient Pages
import PatientAppointmentsPage from "./pages/patient/PatientAppointmentsPage";
import PatientBookPage from "./pages/patient/PatientBookPage";
import MyBillsPage from "./pages/patient/MyBillsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Protected Dashboard Route */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/doctors"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <DoctorsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/departments"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <DepartmentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/appointments"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AppointmentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/billing"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <BillingPage />
                </ProtectedRoute>
              }
            />

            {/* Doctor Routes */}
            <Route
              path="/my-appointments"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <MyAppointmentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patients"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <PatientsPage />
                </ProtectedRoute>
              }
            />

            {/* Receptionist Routes */}
            <Route
              path="/register-patient"
              element={
                <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
                  <RegisterPatientPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-appointment"
              element={
                <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
                  <BookAppointmentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/generate-bill"
              element={
                <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
                  <GenerateBillPage />
                </ProtectedRoute>
              }
            />

            {/* Patient Routes */}
            <Route
              path="/patient-appointments"
              element={
                <ProtectedRoute allowedRoles={['PATIENT']}>
                  <PatientAppointmentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient-book"
              element={
                <ProtectedRoute allowedRoles={['PATIENT']}>
                  <PatientBookPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-bills"
              element={
                <ProtectedRoute allowedRoles={['PATIENT']}>
                  <MyBillsPage />
                </ProtectedRoute>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
