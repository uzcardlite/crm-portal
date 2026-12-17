import { Navigate, useLocation } from "react-router-dom";
import { usePortalAuth } from "../../context/PortalAuthContext";
import LoadingScreen from "../ui/LoadingScreen";

export default function PortalProtectedRoute({ children }) {
  const { isAuthenticated, loading } = usePortalAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
