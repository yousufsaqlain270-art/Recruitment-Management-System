import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ActiveRoles from "./pages/ActiveRoles";
import MyRoles from "./pages/MyRoles";
import RoleDetails from "./pages/RoleDetails";
import CandidateTracker from "./pages/CandidateTracker";

function App() {
  return (
    <Routes>

      {/* Login */}
      <Route
        path="/"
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

    </Routes>
  );
}

export default App;