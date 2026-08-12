import { Navigate, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ActiveRoles from "./pages/ActiveRoles";
import MyRoles from "./pages/MyRoles";
import RoleDetails from "./pages/RoleDetails";
import CandidateTracker from "./pages/CandidateTracker";
import Settings from "./pages/Settings";
import Users from "./pages/Users";

function App() {
  return (
    <Routes>

      {/* Root → Login */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* Active Roles */}
      <Route
        path="/active-roles"
        element={<ActiveRoles />}
      />

      {/* My Roles */}
      <Route
        path="/my-roles"
        element={<MyRoles />}
      />

      {/* Role Details */}
      <Route
        path="/role-details"
        element={<RoleDetails />}
      />

      {/* Candidate Tracker */}
      <Route
        path="/candidate-tracker/:roleId"
        element={<CandidateTracker />}
      />

      {/* Unknown URL → Login */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

      <Route
  path="/users"
  element={<Users />}
/>

      <Route
  path="/settings"
  element={<Settings />}
/>

    </Routes>
  );
}

export default App;