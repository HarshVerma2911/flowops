import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/Login";
import { isAuthenticated } from "./utils/auth";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import Contributors from "./pages/Contributors";
import Submissions from "./pages/Submissions";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root route */}
        <Route
          path="/"
          element={
            isAuthenticated() ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/" element={<Register />} />
        
        <Route path="/register" element={<Register />} />

        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected route */}
        {/* <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <h1 className="text-2xl font-semibold">Dashboard</h1>
              </DashboardLayout>
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/contributors"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Contributors />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/submissions"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Submissions />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
