import { useAuth } from "../contexts/AuthContext"
import React from "react"
import { Navigate } from "react-router-dom"
import LoadingSpinner from "./LoadingSpinner"

// ⚠️ Set to false before deploying to production!
const DEV_BYPASS = false

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth()

  if (DEV_BYPASS) return children

  if (loading) {
    return <LoadingSpinner />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default ProtectedRoute

