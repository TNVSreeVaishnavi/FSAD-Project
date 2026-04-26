import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import BooksPage from "./pages/BooksPage";
import DashboardPage from "./pages/DashboardPage";
import GoalsPage from "./pages/GoalsPage";
import ProfilePage from "./pages/ProfilePage";
import { useAuth } from "./contexts/AuthContext";

const PublicOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/" replace /> : children;
};

const PrivateLayout = ({ children }) => (
  <ProtectedRoute>
    <AppShell>{children}</AppShell>
  </ProtectedRoute>
);

const App = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <PublicOnlyRoute>
          <AuthPage mode="login" />
        </PublicOnlyRoute>
      }
    />
    <Route
      path="/register"
      element={
        <PublicOnlyRoute>
          <AuthPage mode="register" />
        </PublicOnlyRoute>
      }
    />
    <Route path="/" element={<PrivateLayout><DashboardPage /></PrivateLayout>} />
    <Route path="/books" element={<PrivateLayout><BooksPage /></PrivateLayout>} />
    <Route path="/goals" element={<PrivateLayout><GoalsPage /></PrivateLayout>} />
    <Route path="/profile" element={<PrivateLayout><ProfilePage /></PrivateLayout>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
