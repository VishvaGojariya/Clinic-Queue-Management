import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";


import AdminUsers from "./pages/admin/AdminUsers";
import Clinic from "./pages/admin/Clinic";

import BookAppointment from "./pages/patient/BookAppointment";
import MyAppointments from "./pages/patient/MyAppointments";
import MyPrescriptions from "./pages/patient/MyPrescriptions";
import MyReports from "./pages/patient/MyReports";


import DoctorQueue from "./pages/doctor/DoctorQueue";
import AddPrescription from "./pages/doctor/AddPrescription";
import AddReport from "./pages/doctor/AddReport";
import Queue from "./pages/receptionist/Queue";


import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

 
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <AdminUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/clinic"
          element={
            <ProtectedRoute>
              <Clinic />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/book"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/prescriptions"
          element={
            <ProtectedRoute>
              <MyPrescriptions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/reports"
          element={
            <ProtectedRoute>
              <MyReports />
            </ProtectedRoute>
          }
        />

  
        <Route
          path="/doctor/queue"
          element={
            <ProtectedRoute>
              <DoctorQueue />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/prescription"
          element={
            <ProtectedRoute>
              <AddPrescription />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/report"
          element={
            <ProtectedRoute>
              <AddReport />
            </ProtectedRoute>
          }
        />

    
        <Route
          path="/reception/queue"
          element={
            <ProtectedRoute>
              <Queue />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<h1>Page Not Found</h1>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;