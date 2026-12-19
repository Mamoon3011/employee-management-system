
import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import EmployeeForm from "./pages/EmployeeForm";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeHome from "./pages/EmployeeHome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

export default function App() {

  return (
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Admin protected routes */}
        <Route element={
          <ProtectedRoute allowedRoles={["ADMIN"]} />
        }>
          <Route element={<AppLayout />}>

            <Route path="/" element={<Dashboard />} />

            <Route
                path="/employees"
                element={<EmployeeList />}
            />

            <Route
                path="/employees/new"
                element={<EmployeeForm mode="create" />}
            />

            <Route
                path="/employees/:id"
                element={<EmployeeDetails />}
            />

            <Route
                path="/employees/:id/edit"
                element={<EmployeeForm mode="edit" />}
            />

          </Route>
        </Route>

        {/* Employee protected route */}
        <Route element={
          <ProtectedRoute allowedRoles={["EMPLOYEE"]} />
        }>
          <Route
              path="/employee"
              element={<EmployeeHome />}
          />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<NotFound />} />

      </Routes>
  );
}
