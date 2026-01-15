import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ isAuth, role, allowRoles, children }) {
    if (!isAuth) return <Navigate to="/login" replace />

    if (allowRoles && !allowRoles.includes(role)) return <Navigate to="/" replace />

    return children
}
