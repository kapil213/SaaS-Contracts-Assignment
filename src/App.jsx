import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ContractDetailPage from "./pages/ContractDetailPage";
import UploadedFilesPage from "./pages/UploadedFilesPage";
import { AuthContext } from "./contexts/AuthContext";
import { UploadProvider } from "./contexts/UploadContext";

function RequireAuth({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <UploadProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <DashboardPage />
            </RequireAuth>
          }
        />
        <Route
          path="/contracts/:id"
          element={
            <RequireAuth>
              <ContractDetailPage />
            </RequireAuth>
          }
        />
        <Route
          path="/uploads"
          element={
            <RequireAuth>
              <UploadedFilesPage />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </UploadProvider>
  );
}

