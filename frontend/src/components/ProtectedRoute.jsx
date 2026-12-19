
import { Navigate, Outlet } from "react-router-dom";
import authService from "../api/authService";

export default function ProtectedRoute({ allowedRoles }) {

    const authenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    // Redirect users who are not logged in
    if (!authenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    // Restrict pages based on account role
    if (!allowedRoles.includes(user.role)) {
        const destination =
            user.role === "ADMIN" ? "/" : "/employee";

        return <Navigate to={destination} replace />;
    }

    return <Outlet />;
}
