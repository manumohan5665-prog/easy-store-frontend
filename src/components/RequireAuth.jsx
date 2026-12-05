import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RequireAuth() {
    const token = useSelector((state) => state.auth.token);
    const { pathname } = useLocation();

    if (!token) {
        return <Navigate to="/login" replace state={{ from: pathname }} />;
    }

    return <Outlet />;
}