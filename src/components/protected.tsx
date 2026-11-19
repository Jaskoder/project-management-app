import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/auth";

export default function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <p className="text-muted">Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to={`/auth/signin?message=${encodeURIComponent("Signin to access full features")}`}
                replace
                state={{ from: location.pathname }}
            />
        );
    }
    return <Outlet />;
}